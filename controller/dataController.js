const Groq = require("groq-sdk");
const dotenv = require("dotenv");
const db = require('../db/queries');
const sendEmail = require("../utils/emailTransporter");
dotenv.config();

const groq = new Groq({ apiKey: process.env.API_KEY });

const summarizeDataController = async (req, res) => {
    try {
        const { meetingTitle, meetingNotes, customInstructions } = req.body;

        if (!meetingNotes || typeof meetingNotes !== 'string') {
            return res.status(400).json({ error: "Missing or invalid 'meetingNotes' in request body." });
        }

        const prompt = `
        Title: ${meetingTitle || "Untitled"}
        Notes: ${meetingNotes}
        
        Instructions: ${customInstructions || "Summarize the notes clearly."}
        
        Format the output into the following sections:
        - **Summary:** (2–3 sentences overview)
        - **Key Points:** (bullet list of main ideas)
        - **Decisions Made:** (if any)
        - **Action Items:** (who needs to do what, if mentioned)
        `;

        // API CALL
        const response = await groq.chat.completions.create({
            // model: "llama3-70b-8192",
            model: "openai/gpt-oss-120b",
            messages: [
                {
                    role: "user",
                    content: prompt
                }
            ],
            temperature: 0.3,
            max_tokens: 600,
            top_p: 0.95
        });

        const summaryText = response.choices?.[0]?.message?.content || "";
        console.log("Summary:", summaryText);

        await db.addSummaryToDb(meetingTitle, summaryText)

        res.status(200).json({
            success: true,
            summary: summaryText,
        });
    } catch (error) {
        console.error("Error in summarizeDataController:", error);
        res.status(500).json({ error: "Failed to generate summary. Please try again later." });
    }
};

const getSummary = async (req, res) => {
    try {
        const summary = await db.getSummary()
        console.log(summary)
        if (summary) {
            return res.status(200).json({ summary: summary.meeting_summary })
        }
        return res.status(404)
    } catch (error) {
        return res.status(500).json({ error: error.message })
    }
}

const getHistory = async (req, res) => {
    try {
        const history = await db.getHistoryFromDb()
        return res.status(200).json({ historyData: history })
    } catch (error) {
        console.log(error.message)
        return res.status(500).json({ msg: error.message })
    }
}

const deletesummaryUsingId = async (req, res) => {
    const id = req.body.meetingId
    try {
        await db.deleteSummaryFromDb(id)
        return res.status(200).json({ msg: 'done' })
    } catch (error) {
        return res.status(500).json({ msg: error.message })
    }
}

const updateSummary = async (req, res) => {
    const updatedSummary = req.body.updatedSummary
    try {
        await db.updateSummaryInDb(updatedSummary)
        return res.status(200).json({ msg: 'updated!' })
    } catch (error) {
        return res.status(500).json({ msg: error.message })
    }
}

const sendMailFunc = async (req, res) => {
    const recipients = req.body.recipients
    const subject = req.body.subject
    const additionalMessage = req.body.additionalMessage
    const summary = req.body.editedSummary
    const userArr = recipients.split(',')
    console.log(userArr)
    try {
        userArr.forEach((user) => {
            const email = user.trim
            if (email != '') {
                sendEmail(user, subject, summary, additionalMessage)
            }
        })
        return res.status(200).json({ msg: 'Email Sent!' })
    } catch (error) {
        return res.status(500).json({ msg: error.message })
    }
}

module.exports = { summarizeDataController, getSummary, getHistory, deletesummaryUsingId, updateSummary, sendMailFunc };
