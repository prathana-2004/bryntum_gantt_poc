import { Component, ViewChild } from '@angular/core';
import { BryntumGanttComponent } from '@bryntum/gantt-angular';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  @ViewChild('gantt') ganttComponent!: BryntumGanttComponent;

  projectConfig = {
    transport: {
      load: { url: 'http://localhost:3000/api/data' }
    },
    autoLoad: true,
    validateResponse: true
  };

  columns = [
    { type: 'wbs', width: 50 },
    { type: 'name', text: 'KTern Task Name', width: 250 },
    { type: 'startdate', text: 'Start Date' },
    { type: 'duration', text: 'Duration (Days)' },
    { type: 'percentdone', showValue: true, text: 'Status' },
    { type: 'resourceassignment', width: 120, text: 'Assigned To' }
  ];

  ganttConfig = {
    features: {
      rollups: true,
      baselines: true,
      criticalPath: true,
      filterBar: true,
      taskEdit: true
    },
    tbar: [
        {
            type: 'button',
            text: 'Zoom to Fit',
            icon: 'b-fa b-fa-arrows-alt',
            onClick: () => this.ganttComponent.instance.zoomToFit()
        },
        {
            type: 'button',
            text: 'Toggle Critical Path',
            enableToggle: true,
            onToggle: ({ pressed }: any) => {
                this.ganttComponent.instance.features.criticalPaths.disabled = !pressed;
            }
        }
    ]
  };
}