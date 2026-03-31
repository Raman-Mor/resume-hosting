const cdk = require('aws-cdk-lib');
const s3 = require('aws-cdk-lib/aws-s3');
const s3deploy = require('aws-cdk-lib/aws-s3-deployment');
const { Stack, RemovalPolicy } = cdk;
// const sqs = require('aws-cdk-lib/aws-sqs');

class RwcStack extends Stack {
  /**
   *
   * @param {Construct} scope
   * @param {string} id
   * @param {StackProps=} props
   */
  constructor(scope, id, props) {
    super(scope, id, props);
    
    // Create S3 bucket
    const bucket = new s3.Bucket(this, 'ResumeBucket', {
      bucketName: 'raman-resume-mor', // must be globally unique
      websiteIndexDocument: 'index.html', // for static website
      //publicReadAccess: true,            // allow public access
      removalPolicy: cdk.RemovalPolicy.DESTROY, // delete bucket on stack destroy (optional)
      autoDeleteObjects: true            // required if using DESTROY
    });
    //Deploy local website folder to S3
    const deploy = new s3deploy.BucketDeployment(this, 'DeployWebsite', {
      sources: [s3deploy.Source.asset('./website')],
      destinationBucket: bucket
    });

    // Output the website URL
    const outpost = new cdk.CfnOutput(this, 'WebsiteURL', {
      value: bucket.bucketWebsiteUrl,
      description: 'URL of the resume website',
    });

    // The code that defines your stack goes here

    // example resource
    // const queue = new sqs.Queue(this, 'RwcQueue', {
    //   visibilityTimeout: Duration.seconds(300)
    // });
  }
}

module.exports = { RwcStack }
