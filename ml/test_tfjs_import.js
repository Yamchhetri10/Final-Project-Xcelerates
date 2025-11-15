// ml/test_tfjs_import.js
import * as tf from '@tensorflow/tfjs';

console.log('tfjs backend:', tf.getBackend());

// optional: print version if available
if (tf && tf.version && tf.version.tfjs) {
  console.log('tfjs version:', tf.version.tfjs);
}

process.exit(0);
