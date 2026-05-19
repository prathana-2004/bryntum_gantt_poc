const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

const projectData = {
    tasks: {
        rows: [
            { id: 1, name: 'SAP S/4HANA Transformation', startDate: '2026-05-18', duration: 40, expanded: true, children: [
                { id: 2, name: 'Phase 1: Discover', startDate: '2026-05-18', duration: 10, percentDone: 100 },
                { id: 3, name: 'Phase 2: Prepare', startDate: '2026-05-28', duration: 15, percentDone: 45 },
                { id: 4, name: 'Go-Live Milestone', startDate: '2026-06-12', duration: 0, milestone: true },
                { id: 5, name: 'Phase 3: Realize', startDate: '2026-06-12', duration: 15, percentDone: 0 }
            ]}
        ]
    },
    dependencies: {
        rows: [
            { fromEvent: 2, toEvent: 3, type: 2 },
            { fromEvent: 3, toEvent: 4, type: 2 },
            { fromEvent: 4, toEvent: 5, type: 2 }
        ]
    },
    resources: {
        rows: [ { id: 1, name: 'Prath - PM' }, { id: 2, name: 'Lead Consultant' } ]
    },
    assignments: {
        rows: [ { id: 1, event: 2, resource: 1 }, { id: 2, event: 3, resource: 2 } ]
    }
};

app.get('/api/data', (req, res) => res.json(projectData));

app.listen(port, () => console.log(`KTern Backend running at http://localhost:${port}`));
