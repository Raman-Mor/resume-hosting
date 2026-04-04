const cdk = require('aws-cdk-lib');
const s3 = require('aws-cdk-lib/aws-s3');
const s3deploy = require('aws-cdk-lib/aws-s3-deployment');
const { Stack } = cdk;
const cloudfront = require('aws-cdk-lib/aws-cloudfront');
const origins = require('aws-cdk-lib/aws-cloudfront-origins');
const iam = require('aws-cdk-lib/aws-iam');

class RwcStack extends Stack {
  constructor(scope, id, props) {
    super(scope, id, props);

    // Create S3 bucket
    const bucket = new s3.Bucket(this, 'ResumeBucket', {
      bucketName: 'raman-resume-mor',
      // ✅ REMOVED websiteIndexDocument — conflicts with BLOCK_ALL + OAI
      blockPublicAccess: s3.BlockPublicAccess.BLOCK_ALL,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
      autoDeleteObjects: true
    });

    // Grant CloudFront access to the bucket
    const originAccessIdentity = new cloudfront.OriginAccessIdentity(this, 'OAI', {
      comment: 'OAI for Resume Bucket'
    });

    // ✅ Only one policy needed — removed duplicate grantRead
    bucket.addToResourcePolicy(new iam.PolicyStatement({
      actions: ['s3:GetObject'],
      resources: [bucket.arnForObjects('*')],
      principals: [new iam.CanonicalUserPrincipal(
        originAccessIdentity.cloudFrontOriginAccessIdentityS3CanonicalUserId
      )]
    }));

    // Create CloudFront distribution
    const distribution = new cloudfront.Distribution(this, 'ResumeDistribution', {
      defaultBehavior: {
        origin: new origins.S3Origin(bucket, {
          originAccessIdentity: originAccessIdentity
        }),
        viewerProtocolPolicy: cloudfront.ViewerProtocolPolicy.REDIRECT_TO_HTTPS,
        cachePolicy: cloudfront.CachePolicy.CACHING_DISABLED // ✅ disable cache for debugging
      },
      defaultRootObject: 'index.html', // ✅ CloudFront handles root routing
      errorResponses: [
        {
          httpStatus: 403,
          responseHttpStatus: 200,
          responsePagePath: '/index.html'
        },
        {
          httpStatus: 404,
          responseHttpStatus: 200,
          responsePagePath: '/index.html'
        }
      ]
    });

    // Deploy local website folder to S3
    const deploy = new s3deploy.BucketDeployment(this, 'DeployWebsite', {
      sources: [s3deploy.Source.asset('./website')],
      destinationBucket: bucket,
      distribution: distribution,
      distributionPaths: ['/*'],
      exclude: ['.DS_Store', '**/.DS_Store']
    });

    // Output the CloudFront URL
    new cdk.CfnOutput(this, 'WebsiteURL', {
      value: `https://${distribution.distributionDomainName}`,
      description: 'CloudFront URL of the resume website',
    });
  }
}

module.exports = { RwcStack }