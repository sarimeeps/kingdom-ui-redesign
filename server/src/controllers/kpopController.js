import { getPool } from "../services/db.js";

export async function getKpopItems(req, res) {
    try {
        const pool = getPool();
        const {rows} = await pool.query('SELECT * FROM "kpop"')

        const items = rows.map(i => ({
            id: i.kpop_id,
            artist: i.kpop_artist,
            title: i.kpop_title,
            price: i.kpop_price,
            image: i.kpop_image,
            available: i.kpop_available
        }))
        res.json(items)
    } catch (err){
        console.error(err)
        res.status(500).json({error: 'Failed to retrieve kpop items'})
    }
}