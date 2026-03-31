const { Stack, Duration } = require('aws-cdk-lib/core');
const cdk = require('aws-cdk-lib');
const s3 = require('aws-cdk-lib/aws-s3');
//const { Stack } = cdk;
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

    // The code that defines your stack goes here

    // example resource
    // const queue = new sqs.Queue(this, 'RwcQueue', {
    //   visibilityTimeout: Duration.seconds(300)
    // });
  }
}

module.exports = { RwcStack }
