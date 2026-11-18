import 'dotenv/config' 
import { syncData } from '../services/dataSync.js'
import { getPool } from '../services/db.js'
import { bookConfig } from '../services/syncConfigs.js'

try {
    const {synced, removed} = await syncData(bookConfig)
    console.log(`Sycned ${synced} books, removed ${removed}`)
} catch (err) {
    console.error('Sync failed:', err)
    process.exitCode = 1
} finally {
    await getPool().end()
}