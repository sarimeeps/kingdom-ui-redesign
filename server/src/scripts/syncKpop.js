// import 'dotenv/config' 
// import { syncData } from '../services/dataSync.js'
// import { getPool } from '../services/db.js'
// import { kpopConfig } from '../services/syncConfigs.js'

// try {
//     const {synced, removed} = await syncData(kpopConfig)
//     console.log(`Sycned ${synced} kpop items, removed ${removed}`)
// } catch (err) {
//     console.error('Sync failed:', err)
//     process.exitCode = 1
// } finally {
//     await getPool().end()
// }