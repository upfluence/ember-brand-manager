import Engine from '@ember/engine';
import Resolver from 'ember-resolver';
import config from './config/environment';

export default class BrandedEngine extends Engine {
  modulePrefix = config.modulePrefix;
  Resolver = Resolver;
}
