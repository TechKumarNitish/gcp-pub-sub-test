const {PubSub} = require('@google-cloud/pubsub');

async function subscribeMessages() {
  const pubsub = new PubSub({
    projectId: 'stable-sylph-403810',
    keyFilename: './service-account.json'
  });

  const subscriptionName = 'sm-test-sub';

  const subscription = pubsub.subscription(subscriptionName);

  subscription.on('message', (msg) => {
    console.log(`Received: ${msg.data.toString()}`);
    msg.ack();
  });

  subscription.on('error', console.error);

  console.log('Listening...');
}

subscribeMessages();
