import { ApplicationConfig } from '@angular/core';
import { provideIndexedDb, DBConfig } from 'ngx-indexed-db';

const dbConfig: DBConfig = {
  name: 'UsersDB',
  version: 1,
  objectStoresMeta: [{
    store: 'users',
    storeConfig: { keyPath: 'id', autoIncrement: true },
    storeSchema: [
      { name: 'name', keypath: 'name', options: { unique: false } },
      { name: 'email', keypath: 'email', options: { unique: true } }
    ]
  }]
};

export const appConfig: ApplicationConfig = {
  providers: [
    provideIndexedDb(dbConfig)
  ]
};