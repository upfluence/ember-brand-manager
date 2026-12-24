import Application from '@ember/application';
import Resolver from 'ember-resolver';
import loadInitializers from 'ember-load-initializers';
import config from './config/environment';

export default class App extends Application {
  modulePrefix = config.modulePrefix;
  Resolver = Resolver;
  engines = { 'branded-engine': { dependencies: {} } };
}

loadInitializers(App, config.modulePrefix);
