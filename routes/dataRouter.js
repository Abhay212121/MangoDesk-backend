const { Router } = require('express')
const { summarizeDataController, getSummary, getHistory, deletesummaryUsingId, updateSummary, sendMailFunc } = require('../controller/dataController')

const dataRouter = Router()

dataRouter.post('/summarizedata', summarizeDataController)
dataRouter.post('/deletesummary', deletesummaryUsingId)
dataRouter.post('/updatesummary', updateSummary)
dataRouter.post('/sendmail', sendMailFunc)
dataRouter.get('/getsummary', getSummary)
dataRouter.get('/gethistory', getHistory)

module.exports = dataRouter