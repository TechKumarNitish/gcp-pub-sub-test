const {PubSub} = require('@google-cloud/pubsub');

async function publishMessage() {
  const pubsub = new PubSub({
    projectId: 'stable-sylph-403810',
    keyFilename: './service-account.json'
  });

  const topicName = 'sm-test';
  const dataBuffer = Buffer.from('hello from pubsub');

  const messageId = await pubsub.topic(topicName).publish(dataBuffer);
  console.log(`Published with ID: ${messageId}`);
}

publishMessage().catch(console.error);
