import { getPool } from './db.js'
import { loadInventory } from './cloverData.js'
import { fetchGoogleCover } from './bookCovers.js'

//fetching and inserting new item data from clover into neon and removing deleted items
export async function syncData(config, { limit } = {}) {
    const { categoryId, table, key, columns, updateColumns, parse } = config
    const pool = getPool()

        const data = await loadInventory(categoryId, { max: limit })

        const byKey = new Map()
        for (const item of data.elements) {
            const row = parse(item)
            if (!row || row[key] == null) continue
            byKey.set(row[key], row)
        }

        const rows = [...byKey.values()]

        const allowDelete = (limit == null || limit === Infinity) && rows.length > 0

        const names = Object.keys(columns);
        const unnestValues = names.map((n, i) => `$${i + 1}::${columns[n]}[]`).join(',')
        const setClause = updateColumns.map( c => `${c} = EXCLUDED.${c}`).join(', ')

        await pool.query(
            `INSERT INTO "${table}"
                (${names.join(', ')})
                SELECT * FROM unnest(${unnestValues})
                ON CONFLICT (${key}) DO UPDATE SET ${setClause}`, 
                names.map(n => rows.map(r => r[n]))
        )

        let removed = 0;

        if (allowDelete) {
            const { rows: existing } = await pool.query(`SELECT ${key} FROM "${table}"`);
            const removeKeys = existing.map(r => r[key]).filter(k => !byKey.has(k))

            if (removeKeys.length > Math.max(10, existing.length * 0.2)) {
                throw new Error(
                    `Refusing to delete ${removeKeys.length} of ${existing.length} from table ${table}; possible bad fetch`
                )
            }

            if (removeKeys.length) {
                const result = await pool.query(
                    `DELETE FROM "${table}" WHERE ${key} = ANY($1::text[])`,
                    [removeKeys]
                )
                removed = result.rowCount
            }
        }

        return { synced: rows.length, removed }
}

const sleep = ms => new Promise(r => setTimeout(r, ms))

//fetching covers for books stored without a cover
export async function syncCovers({ limit = 50 } = {}) {
    const pool = getPool()

    const { rows } = await pool.query(
        `SELECT book_id, book_title, book_author FROM "books"
        WHERE book_cover IS NULL AND book_title IS NOT NULL AND book_author IS NOT NULL
        LIMIT $1
        `, [limit]
    )

    let found = 0
    for (const book of rows) {
        try {
            const cover = await fetchGoogleCover(book.book_title, book.book_author)
            if (cover) {
                await pool.query(
                    `UPDATE "books" SET book_cover = $1 WHERE book_id = $2`,
                    [cover, book.book_id]
                )
                found++
            } else {
                console.log(`No cover for ${book.book_title}`)
            }
        } catch (err) {
            console.error(err.message)
        }
        await sleep(1200)
    }
    return { checked: rows.length, found }
}