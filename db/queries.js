const pool = require('./pool')

const addSummaryToDb = async (title, summary) => {
    try {
        await pool.query(`INSERT INTO meetings_data(meeting_title,meeting_summary) VALUES($1,$2)`, [title, summary])
    } catch (error) {
        console.log(error.message)
    }
}

const getSummary = async () => {
    try {
        const { rows } = await pool.query(`SELECT * FROM meetings_data`)
        return rows.at(-1)
    } catch (error) {
        console.log(error.message)
    }
}

const getHistoryFromDb = async () => {
    try {
        const { rows } = await pool.query(`SELECT * FROM meetings_data ORDER BY created_at DESC`)
        return rows
    } catch (error) {
        console.log(error.message)
    }
}

const deleteSummaryFromDb = async (id) => {
    try {
        await pool.query(`DELETE FROM meetings_data WHERE meeting_id = $1`, [id])
    } catch (error) {
        console.log(error.message)
    }
}

const updateSummaryInDb = async (newSummary) => {
    try {
        await pool.query(
            `UPDATE meetings_data
             SET meeting_summary = $1
             WHERE meeting_id = (
                 SELECT meeting_id
                 FROM meetings_data
                 ORDER BY meeting_id DESC
                 LIMIT 1
             )`,
            [newSummary]
        )
    } catch (error) {
        console.log(error.message)
    }
}


module.exports = { addSummaryToDb, getSummary, getHistoryFromDb, deleteSummaryFromDb, updateSummaryInDb }