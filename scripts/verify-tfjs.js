const tf = require('@tensorflow/tfjs');
console.log('TensorFlow.js backend:', tf.getBackend());
console.log('tf version:', tf.version_tfjs);
const a = tf.tensor([1, 2, 3]);
console.log('tensor:', a.toString());
