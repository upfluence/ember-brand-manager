'use strict';

module.exports = function (environment) {
  return {
    modulePrefix: 'test-app',
    environment,
    rootURL: '/',
    locationType: 'history',
    EmberENV: { EXTEND_PROTOTYPES: false },
    APP: {}
  };
};
