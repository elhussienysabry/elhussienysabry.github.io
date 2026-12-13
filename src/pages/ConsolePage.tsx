import React from 'react';
import { PageShell, PageHeader } from '@/components/layout/PageShell';
import { DataConsole } from '@/components/terminal/DataConsole';

const cheatSheet = [
  { cmd: 'pipeline run', desc: 'Simulate the RetailFlow ELT run, stage by stage.' },
  { cmd: 'pipeline run spark', desc: 'Start the Spark-Docker cluster and run a job.' },
  { cmd: 'projects', desc: 'List the project ids, then open project retailflow.' },
  { cmd: 'query select', desc: 'Run a small warehouse query against the demo table.' },
  { cmd: 'cat about.md', desc: 'Read the short profile from the board.' },
  { cmd: 'todo', desc: 'List the three items on the notes desk.' },
  { cmd: 'open notes', desc: 'Jump to the notes page.' },
  { cmd: 'theme dark', desc: 'Switch the chalkboard to its darker wood.' },
];

export function ConsolePage() {
  return (
    <PageShell className="console-page">
      <PageHeader
        kicker="Console · simulator"
        title={
          <>
            Run the <em>system.</em>
          </>
        }
        lede="A small local simulator of the work behind this site. No server, no account: the pipeline stages, the query result and the project list are controlled by the source in this repository."
        meta={
          <>
            <b>08 commands to try</b>
            <br />
            pipelines · queries · routes
            <br />
            Runs in your browser
          </>
        }
      />

      <div className="console-layout">
        <div className="console-plate">
          <div className="term-top">
            <span className="term-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="term-title">elhussieny@portfolio: ~</span>
            <span className="term-live">interactive</span>
          </div>
          <DataConsole variant="page" />
        </div>

        <aside className="console-guide" aria-labelledby="console-guide-title">
          <p className="guest-kicker" id="console-guide-title">
            Cheat sheet
          </p>
          <p className="console-guide-lede">
            Type a command in the console, or press ↑ to reuse one. Use <b>help</b> for the full list.
          </p>
          <ul>
            {cheatSheet.map((item) => (
              <li key={item.cmd}>
                <code>{item.cmd}</code>
                <span>{item.desc}</span>
              </li>
            ))}
          </ul>
          <p className="console-guide-note">
            Everything here is a simulation. It reads real content from the site, but it does not
            touch a database or start a container.
          </p>
        </aside>
      </div>
    </PageShell>
  );
}
