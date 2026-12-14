/*****
 License
 --------------
 Copyright © 2020-2025 Mojaloop Foundation
 The Mojaloop files are made available by the Mojaloop Foundation under the Apache License, Version 2.0 (the "License") and you may not use these files except in compliance with the License. You may obtain a copy of the License at

 http://www.apache.org/licenses/LICENSE-2.0

 Unless required by applicable law or agreed to in writing, the Mojaloop files are distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the License for the specific language governing permissions and limitations under the License.

 Contributors
 --------------
 This is the official list of the Mojaloop project contributors for this file.
 Names of the original copyright holders (individuals or organizations)
 should be listed with a '*' in the first column. People who have
 contributed from an organization can be listed under the organization
 that actually holds the copyright for their contributions (see the
 Mojaloop Foundation for an example). Those individuals should have
 their names indented and be marked with a '-'. Email address can be added
 optionally within square brackets <email>.

 * Mojaloop Foundation
 - Name Surname <name.surname@mojaloop.io>
 --------------
 ******/

'use strict'

const src = '../../../src'
const Test = require('tapes')(require('tape'))
const Sinon = require('sinon')
const Config = require(`${src}/lib/config`)
const Proxyquire = require('proxyquire')
const { Endpoints, Participants } = require('@mojaloop/central-services-shared').Util
const Boom = require('@hapi/boom')
const Kafka = require('@mojaloop/central-services-stream').Util
const Logger = require('@mojaloop/central-services-logger')

Test('setup', setupTest => {
  let sandbox
  let oldHostName
  const hostName = 'http://test.com'
  let Setup
  let RegisterHandlersStub
  let PluginsStub
  let HapiStub
  let serverStub

  setupTest.beforeEach(test => {
    sandbox = Sinon.createSandbox()
    sandbox.stub(Endpoints, 'initializeCache').returns(Promise.resolve(true))
    sandbox.stub(Kafka.Producer, 'connectAll').returns(Promise.resolve(true))
    sandbox.stub(Logger, 'isErrorEnabled').value(true)
    sandbox.stub(Logger, 'isInfoEnabled').value(true)
    sandbox.stub(Logger, 'isDebugEnabled').value(true)
    PluginsStub = {
      registerPlugins: sandbox.stub().returns(Promise.resolve())
    }

    serverStub = {
      connection: sandbox.stub(),
      register: sandbox.stub(),
      ext: sandbox.stub(),
      start: sandbox.stub(),
      method: sandbox.stub(),
      info: {
        uri: sandbox.stub()
      },
      route: sandbox.stub().returns([])
    }

    HapiStub = {
      Server: sandbox.stub().returns(serverStub)
    }

    RegisterHandlersStub = {
      registerAllHandlers: sandbox.stub().returns(Promise.resolve()),
      registerNotificationHandler: sandbox.stub().returns(Promise.resolve())
    }

    Setup = Proxyquire('../../../src/shared/setup', {
      '../handlers/register': RegisterHandlersStub,
      './plugins': PluginsStub,
      '@hapi/hapi': HapiStub,
      '../lib/config': Config
    })

    oldHostName = Config.HOSTNAME
    Config.HOSTNAME = hostName

    test.end()
  })

  setupTest.afterEach(test => {
    sandbox.restore()

    Config.HOSTNAME = oldHostName

    test.end()
  })

  setupTest.test('createServer should', async (createServerTest) => {
    createServerTest.test('throw error on fail', async (test) => {
      const errorToThrow = new Boom.Boom('Throw error')

      PluginsStub = {
        registerPlugins: sandbox.stub().returns(Promise.resolve())
      }

      serverStub = {
        register: sandbox.stub(),
        start: sandbox.stub().throws(errorToThrow),
        info: { uri: 'http://server-info-uri' },
        route: sandbox.stub().returns([])
      }

      HapiStub = {
        Server: sandbox.stub().returns(serverStub)
      }

      Setup = Proxyquire('../../../src/shared/setup', {
        '@hapi/hapi': HapiStub,
        './plugins': PluginsStub,
        '../lib/config': Config
      })

      Setup.createServer(200, []).then(() => {
        test.fail('Should not have successfully created server')
        test.end()
      }).catch(err => {
        test.ok(err instanceof Error)
        test.end()
      })
    })
    createServerTest.end()
  })

  setupTest.test('initialize should', async (initializeTest) => {
    initializeTest.test('return hapi server for "api"', async (test) => {
      const service = 'api'

      Setup.initialize({ service }).then(s => {
        test.equal(s, serverStub)
        test.end()
      }).catch(err => {
        test.fail(`Should have not received an error: ${err}`)
        test.end()
      })
    })

    initializeTest.test('return hapi server for "api" and register producers', async (test) => {
      const service = 'api'
      Config.HANDLERS_DISABLED = true
      Setup.initialize({ service }).then(s => {
        test.equal(s, serverStub)
        Config.HANDLERS_DISABLED = false
        test.end()
      }).catch(err => {
        test.fail(`Should have not received an error: ${err}`)
        test.end()
      })
    })

    initializeTest.test('return hapi server for "handler"', async (test) => {
      const service = 'handler'

      Setup.initialize({ service }).then(s => {
        test.equal(s, serverStub)
        test.end()
      }).catch(err => {
        test.fail(`Should have not received an error: ${err}`)
        test.end()
      })
    })

    initializeTest.test('return throw an exception for server "undefined"', async (test) => {
      const service = 'undefined'

      Setup.initialize({ service }).then(s => {
        test.equal(s, serverStub)
        test.end()
      }).catch(err => {
        test.ok(err.message === `No valid service type ${service} found!`)
        test.end()
      })
    })

    initializeTest.test('run Handlers if runHandlers flag enabled and start API', async (test) => {
      const service = 'handler'

      Setup.initialize({ service, runHandlers: true }).then((s) => {
        test.ok(RegisterHandlersStub.registerAllHandlers.called)
        test.equal(s, serverStub)
        test.end()
      }).catch(err => {
        test.fail(`Should have not received an error: ${err}`)
        test.end()
      })
    })

    initializeTest.test('run Handlers if runHandlers flag enabled and DONT start API', async (test) => {
      const ConfigStub = Config
      ConfigStub.HANDLERS_API_DISABLED = true

      Setup = Proxyquire('../../../src/shared/setup', {
        '../handlers/register': RegisterHandlersStub,
        './plugins': PluginsStub,
        '@hapi/hapi': HapiStub,
        '../lib/config': ConfigStub
      })

      const service = 'handler'

      sandbox.stub(Config, 'HANDLERS_API_DISABLED').returns(true)
      Setup.initialize({ service, runHandlers: true }).then((s) => {
        test.ok(RegisterHandlersStub.registerAllHandlers.called)
        test.equal(s, undefined)
        test.end()
      }).catch(err => {
        test.fail(`Should have not received an error: ${err}`)
        test.end()
      })
    })

    initializeTest.test('dont initialize the instrumentation if the INSTRUMENTATION_METRICS_DISABLED is disabled', async (test) => {
      const ConfigStub = Config
      ConfigStub.HANDLERS_API_DISABLED = true
      ConfigStub.INSTRUMENTATION_METRICS_DISABLED = true

      Setup = Proxyquire('../../../src/shared/setup', {
        '../handlers/register': RegisterHandlersStub,
        './plugins': PluginsStub,
        '@hapi/hapi': HapiStub,
        '../lib/config': ConfigStub
      })

      const service = 'handler'

      sandbox.stub(Config, 'HANDLERS_API_DISABLED').returns(true)
      Setup.initialize({ service, runHandlers: true }).then((s) => {
        test.ok(RegisterHandlersStub.registerAllHandlers.called)
        test.equal(s, undefined)
        test.end()
      }).catch(err => {
        test.fail(`Should have not received an error: ${err}`)
        test.end()
      })
    })

    initializeTest.test('run invalid Handler if runHandlers flag enabled with handlers[] populated', async (test) => {
      const service = 'api'

      const notificationHandler = {
        type: 'notification',
        enabled: true
      }

      const unknownHandler = {
        type: 'undefined',
        enabled: true
      }

      const modulesList = [
        notificationHandler,
        unknownHandler
      ]

      Setup.initialize({ service, runHandlers: true, handlers: modulesList }).then(() => {
        test.fail('Expected exception to be thrown')
        test.end()
      }).catch(err => {
        console.log(err)
        test.ok(RegisterHandlersStub.registerNotificationHandler.called)
        test.notOk(RegisterHandlersStub.registerAllHandlers.called)
        test.ok(err.message === `Handler Setup - ${JSON.stringify(unknownHandler)} is not a valid handler to register!`)
        test.end()
      })
    })

    initializeTest.test('run Handler if runHandlers flag enabled with handlers[] populated', async (test) => {
      const service = 'api'

      const notificationHandler = {
        type: 'notification',
        enabled: true
      }

      const modulesList = [
        notificationHandler
      ]

      Setup.initialize({ service, runHandlers: true, handlers: modulesList }).then(() => {
        test.ok(RegisterHandlersStub.registerNotificationHandler.called)
        test.notOk(RegisterHandlersStub.registerAllHandlers.called)
        test.end()
      }).catch(err => {
        test.fail(`Should have not received an error: ${err}`)
        test.end()
      })
    })

    initializeTest.test('run no Handlers if runHandlers flag enabled with handlers[] populated and the notificationHandler is disabled', async (test) => {
      const service = 'api'

      const notificationHandler = {
        type: 'notification',
        enabled: false
      }

      const modulesList = [
        notificationHandler
      ]

      Setup.initialize({ service, runHandlers: true, handlers: modulesList }).then(() => {
        test.notOk(RegisterHandlersStub.registerNotificationHandler.called)
        test.notOk(RegisterHandlersStub.registerAllHandlers.called)
        test.end()
      }).catch(err => {
        test.fail(`Should have not received an error: ${err}`)
        test.end()
      })
    })

    initializeTest.test('run all Handlers if runHandlers flag enabled with handlers[] is empty', async (test) => {
      const service = 'api'

      const modulesList = []

      Setup.initialize({ service, runHandlers: true, handlers: modulesList }).then(() => {
        test.notOk(RegisterHandlersStub.registerNotificationHandler.called)
        test.ok(RegisterHandlersStub.registerAllHandlers.called)
        test.end()
      }).catch(err => {
        test.fail(`Should have not received an error: ${err}`)
        test.end()
      })
    })

    initializeTest.end()
  })

  setupTest.test('stop should', async (stopTest) => {
    const recordStops = (order, { failServer = false } = {}) => {
      serverStub.stop = sandbox.stub().callsFake(async () => {
        order.push('server')
        if (failServer) throw new Error('server stop failed')
      })
      RegisterHandlersStub.disconnectAllHandlers = sandbox.stub().callsFake(async () => { order.push('consumers') })
      sandbox.stub(Kafka.Producer, 'disconnect').callsFake(async () => { order.push('producers') })
      sandbox.stub(Endpoints, 'stopCache').callsFake(async () => { order.push('endpoints') })
      sandbox.stub(Participants, 'stopCache').callsFake(async () => { order.push('participants') })
    }
    const startApiWithHandlers = () => Setup.initialize({ service: 'api', runHandlers: true, handlers: [{ type: 'notification', enabled: true }] })

    stopTest.test('close the server first, then the consumers, the producers and the caches', async (test) => {
      const order = []
      recordStops(order)
      await startApiWithHandlers()

      await Setup.stop()
      test.deepEqual(order.slice(0, 3), ['server', 'consumers', 'producers'])
      test.deepEqual(order.slice(3).sort(), ['endpoints', 'participants'])
      test.end()
    })

    stopTest.test('close everything when a step fails, then throw', async (test) => {
      const order = []
      recordStops(order, { failServer: true })
      await startApiWithHandlers()

      try {
        await Setup.stop()
        test.fail('should have thrown')
      } catch (err) {
        test.ok(err instanceof AggregateError)
        test.equal(err.errors.length, 1)
      }
      test.deepEqual(order.slice(0, 3), ['server', 'consumers', 'producers'])
      test.deepEqual(order.slice(3).sort(), ['endpoints', 'participants'])
      test.end()
    })

    stopTest.test('close the handlers started without a handler list', async (test) => {
      const order = []
      recordStops(order)
      await Setup.initialize({ service: 'api', runHandlers: true })

      await Setup.stop()
      test.ok(RegisterHandlersStub.registerAllHandlers.called)
      test.deepEqual(order.slice(0, 3), ['server', 'consumers', 'producers'])
      test.ok(order.includes('endpoints'), 'the endpoints cache was stopped')
      test.end()
    })

    stopTest.test('close the payload cache of the server', async (test) => {
      const { PAYLOAD_STORAGES } = require(`${src}/lib/payloadCache/constants`)
      const payloadCache = { disconnect: sandbox.stub().resolves() }
      const previous = { cache: Config.PAYLOAD_CACHE, storage: Config.ORIGINAL_PAYLOAD_STORAGE }
      Config.PAYLOAD_CACHE = { ...Config.PAYLOAD_CACHE, enabled: true }
      Config.ORIGINAL_PAYLOAD_STORAGE = PAYLOAD_STORAGES.redis
      try {
        recordStops([])
        Setup = Proxyquire(`${src}/shared/setup`, {
          '../handlers/register': RegisterHandlersStub,
          './plugins': PluginsStub,
          '@hapi/hapi': HapiStub,
          '../lib/config': Config,
          '../lib/payloadCache': { createPayloadCache: () => payloadCache }
        })
        await Setup.createServer(200, {}, [], [])

        await Setup.stop()
        test.ok(payloadCache.disconnect.calledOnce)
      } finally {
        Config.PAYLOAD_CACHE = previous.cache
        Config.ORIGINAL_PAYLOAD_STORAGE = previous.storage
      }
      test.end()
    })

    stopTest.test('close nothing twice', async (test) => {
      const order = []
      recordStops(order)
      await startApiWithHandlers()

      await Setup.stop()
      await Setup.stop()
      test.equal(order.filter(step => step === 'server').length, 1)
      test.end()
    })

    stopTest.end()
  })

  setupTest.end()
})
