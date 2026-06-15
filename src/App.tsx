import { useState } from 'react';
import {
  AppShell,
  PageHeader,
  Card,
  CardHeader,
  CardBody,
  Badge,
  Button,
  Alert,
  Modal,
  MetricRing,
  ProgressBar,
  Avatar,
  AvatarGroup,
  Tabs,
  Divider,
  Toggle,
  Input,
  Select,
  EmptyState,
  Stack,
  DescriptionList,
  type NavItem,
  type Tab,
} from '@company/ui-core';

const navItems: NavItem[] = [
  { label: 'Overview', href: '/' },
  { label: 'Frameworks', href: '/frameworks' },
  { label: 'Tasks', href: '/tasks' },
  { label: 'Reports', href: '/reports' },
  { label: 'Components', href: '/components' },
  { label: 'Settings', href: '/settings' },
];

const Logo = () => (
  <div className="size-8 rounded-lg bg-brand-600 flex items-center justify-center">
    <span className="text-white font-bold text-sm">K</span>
  </div>
);

// --- Overview (dashboard with metric rings and progress) ---
function OverviewPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Compliance overview"
        subtitle="Q3 2024 compliance posture across all frameworks"
        actions={<Button size="sm">Generate report</Button>}
      />

      {/* Metric rings — visual, spacious */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <Card className="flex items-center justify-center py-6">
          <MetricRing value={87} label="Overall score" size="lg" variant="success" />
        </Card>
        <Card className="flex items-center justify-center py-6">
          <MetricRing value={92} label="ISO 27001" size="lg" variant="brand" />
        </Card>
        <Card className="flex items-center justify-center py-6">
          <MetricRing value={78} label="GDPR" size="lg" variant="warning" />
        </Card>
        <Card className="flex items-center justify-center py-6">
          <MetricRing value={95} label="SOC 2" size="lg" variant="success" />
        </Card>
      </div>

      {/* Progress breakdown */}
      <Card>
        <h3 className="font-semibold text-text-primary mb-5">Framework progress</h3>
        <div className="space-y-5">
          <ProgressBar value={92} label="ISO 27001" showValue variant="brand" />
          <ProgressBar value={78} label="GDPR" showValue variant="warning" />
          <ProgressBar value={95} label="SOC 2 Type II" showValue variant="success" />
          <ProgressBar value={64} label="NIST CSF" showValue variant="error" />
          <ProgressBar value={88} label="PCI DSS" showValue variant="brand" />
        </div>
      </Card>

      <Alert variant="info" title="Q3 audit approaching">
        External audit scheduled for August 15. 4 outstanding items require attention before the deadline.
      </Alert>

      {/* Team workload — completely different from app1 */}
      <Card>
        <CardHeader>
          <h3 className="font-semibold text-text-primary">Team workload</h3>
          <p className="text-sm text-text-secondary mt-0.5">Current task distribution</p>
        </CardHeader>
        <CardBody>
          <div className="space-y-4">
            {[
              { name: 'Sarah Chen', tasks: 8, completed: 6 },
              { name: 'James Miller', tasks: 5, completed: 2 },
              { name: 'Alex Torres', tasks: 6, completed: 5 },
              { name: 'Priya Patel', tasks: 4, completed: 4 },
            ].map((person) => (
              <div key={person.name} className="flex items-center gap-4">
                <Avatar name={person.name} size="sm" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-text-primary">{person.name}</span>
                    <span className="text-xs text-text-secondary">{person.completed}/{person.tasks} tasks</span>
                  </div>
                  <ProgressBar
                    value={person.completed}
                    max={person.tasks}
                    size="sm"
                    variant={person.completed === person.tasks ? 'success' : 'brand'}
                  />
                </div>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>
    </div>
  );
}

// --- Frameworks page (card grid with detail expand) ---
function FrameworksPage() {
  const frameworks = [
    { id: 'iso', name: 'ISO 27001', controls: 93, compliant: 86, status: 'Active', nextAudit: 'Aug 15, 2024' },
    { id: 'gdpr', name: 'GDPR', controls: 45, compliant: 35, status: 'Active', nextAudit: 'Sep 1, 2024' },
    { id: 'soc2', name: 'SOC 2 Type II', controls: 64, compliant: 61, status: 'Active', nextAudit: 'Oct 20, 2024' },
    { id: 'nist', name: 'NIST CSF', controls: 108, compliant: 69, status: 'In progress', nextAudit: 'Nov 1, 2024' },
    { id: 'pci', name: 'PCI DSS', controls: 78, compliant: 69, status: 'Active', nextAudit: 'Dec 15, 2024' },
    { id: 'hipaa', name: 'HIPAA', controls: 54, compliant: 0, status: 'Not started', nextAudit: '—' },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Frameworks"
        subtitle="Manage compliance frameworks and track control implementation"
        actions={<Button size="sm">Add framework</Button>}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {frameworks.map((fw) => (
          <Card key={fw.id}>
            <div className="flex items-start justify-between mb-4">
              <div>
                <h4 className="font-semibold text-text-primary">{fw.name}</h4>
                <p className="text-xs text-text-secondary mt-0.5">Next audit: {fw.nextAudit}</p>
              </div>
              <Badge variant={fw.status === 'Active' ? 'success' : fw.status === 'In progress' ? 'brand' : 'neutral'}>
                {fw.status}
              </Badge>
            </div>
            <ProgressBar
              value={fw.compliant}
              max={fw.controls}
              showValue
              size="md"
              variant={fw.compliant / fw.controls > 0.9 ? 'success' : fw.compliant / fw.controls > 0.7 ? 'brand' : 'warning'}
            />
            <p className="text-xs text-text-secondary mt-2">{fw.compliant} of {fw.controls} controls implemented</p>
            <Divider className="my-4" />
            <div className="flex items-center justify-between">
              <AvatarGroup>
                <Avatar name="Sarah C." size="sm" />
                <Avatar name="James M." size="sm" />
              </AvatarGroup>
              <Button variant="ghost" size="sm">View controls →</Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

// --- Tasks page (kanban-style columns) ---
function TasksPage() {
  const [taskTab, setTaskTab] = useState('board');
  const taskTabs: Tab[] = [
    { id: 'board', label: 'Board' },
    { id: 'list', label: 'List' },
  ];

  const columns = [
    {
      title: 'To do', color: 'bg-surface-tertiary',
      tasks: [
        { id: 'T-42', title: 'Update data retention policy', framework: 'GDPR', assignee: 'James Miller', priority: 'High' },
        { id: 'T-43', title: 'Complete vendor questionnaire', framework: 'SOC 2', assignee: 'Alex Torres', priority: 'Medium' },
      ],
    },
    {
      title: 'In progress', color: 'bg-brand-100',
      tasks: [
        { id: 'T-38', title: 'Annual risk assessment', framework: 'ISO 27001', assignee: 'Sarah Chen', priority: 'High' },
        { id: 'T-39', title: 'Access control audit', framework: 'ISO 27001', assignee: 'Priya Patel', priority: 'Medium' },
        { id: 'T-40', title: 'Privacy impact assessment', framework: 'GDPR', assignee: 'James Miller', priority: 'Low' },
      ],
    },
    {
      title: 'In review', color: 'bg-amber-100',
      tasks: [
        { id: 'T-35', title: 'Incident response plan update', framework: 'NIST CSF', assignee: 'Sarah Chen', priority: 'High' },
      ],
    },
    {
      title: 'Complete', color: 'bg-emerald-100',
      tasks: [
        { id: 'T-30', title: 'Encryption audit', framework: 'PCI DSS', assignee: 'Alex Torres', priority: 'Medium' },
        { id: 'T-31', title: 'BCP testing', framework: 'ISO 27001', assignee: 'Priya Patel', priority: 'Low' },
      ],
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Tasks"
        subtitle="Compliance obligations and action items"
        actions={
          <div className="flex gap-2">
            <Select
              options={[
                { value: 'all', label: 'All frameworks' },
                { value: 'iso', label: 'ISO 27001' },
                { value: 'gdpr', label: 'GDPR' },
                { value: 'soc2', label: 'SOC 2' },
              ]}
              defaultValue="all"
            />
            <Button size="sm">Add task</Button>
          </div>
        }
      />

      <Tabs tabs={taskTabs} activeTab={taskTab} onTabChange={setTaskTab} variant="pills" />

      {taskTab === 'board' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {columns.map((col) => (
            <div key={col.title}>
              <div className="flex items-center gap-2 mb-3">
                <div className={`size-2.5 rounded-full ${col.color}`} />
                <span className="text-sm font-medium text-text-primary">{col.title}</span>
                <span className="text-xs text-text-tertiary">{col.tasks.length}</span>
              </div>
              <div className="space-y-3">
                {col.tasks.map((task) => (
                  <Card key={task.id} padding="sm" className="hover:ring-brand-300 transition-all">
                    <div className="flex items-start justify-between mb-2">
                      <span className="text-xs text-text-tertiary font-mono">{task.id}</span>
                      <Badge variant={task.priority === 'High' ? 'warning' : task.priority === 'Medium' ? 'brand' : 'neutral'}>
                        {task.priority}
                      </Badge>
                    </div>
                    <p className="text-sm font-medium text-text-primary mb-3">{task.title}</p>
                    <div className="flex items-center justify-between">
                      <Badge variant="neutral">{task.framework}</Badge>
                      <Avatar name={task.assignee} size="sm" />
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {taskTab === 'list' && (
        <Card>
          <EmptyState
            title="List view coming soon"
            description="Switch to board view to see your tasks organized by status."
            action={<Button size="sm" onClick={() => setTaskTab('board')}>Switch to board</Button>}
          />
        </Card>
      )}
    </div>
  );
}

// --- Reports page (document-style) ---
function ReportsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Reports"
        subtitle="Generate and download compliance reports"
        actions={<Button size="sm">New report</Button>}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {[
            { title: 'Q2 2024 Compliance Summary', type: 'Quarterly', date: 'Jun 30, 2024', status: 'Ready', pages: 24 },
            { title: 'ISO 27001 Gap Analysis', type: 'Framework', date: 'Jun 15, 2024', status: 'Ready', pages: 18 },
            { title: 'GDPR Data Mapping Report', type: 'Assessment', date: 'Jun 1, 2024', status: 'Ready', pages: 32 },
            { title: 'Q3 Risk Assessment (Draft)', type: 'Quarterly', date: 'Jul 10, 2024', status: 'Draft', pages: 12 },
          ].map((report) => (
            <Card key={report.title}>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <h4 className="font-medium text-text-primary">{report.title}</h4>
                    <Badge variant={report.status === 'Ready' ? 'success' : 'neutral'}>{report.status}</Badge>
                  </div>
                  <p className="text-sm text-text-secondary">{report.type} · {report.pages} pages · Generated {report.date}</p>
                </div>
                <Button variant="secondary" size="sm">Download</Button>
              </div>
            </Card>
          ))}
        </div>

        <div className="space-y-4">
          <Card>
            <h4 className="font-medium text-text-primary mb-4">Quick generate</h4>
            <Stack gap="md">
              <Select
                label="Report type"
                options={[
                  { value: 'quarterly', label: 'Quarterly summary' },
                  { value: 'framework', label: 'Framework specific' },
                  { value: 'gap', label: 'Gap analysis' },
                ]}
                placeholder="Select type..."
              />
              <Select
                label="Framework"
                options={[
                  { value: 'all', label: 'All frameworks' },
                  { value: 'iso', label: 'ISO 27001' },
                  { value: 'gdpr', label: 'GDPR' },
                  { value: 'soc2', label: 'SOC 2' },
                ]}
                placeholder="Select framework..."
              />
              <Button className="w-full">Generate report</Button>
            </Stack>
          </Card>
          <Card>
            <h4 className="font-medium text-text-primary mb-3">Report schedule</h4>
            <div className="space-y-3">
              <Toggle checked={true} onChange={() => {}} label="Weekly summary" description="Every Monday at 9am" />
              <Toggle checked={true} onChange={() => {}} label="Monthly report" description="First of each month" />
              <Toggle checked={false} onChange={() => {}} label="Ad-hoc alerts" description="On critical findings" />
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

// --- Components showcase ---
function ComponentsPage() {
  const [tabDemo, setTabDemo] = useState('tab1');
  const demoTabs: Tab[] = [
    { id: 'tab1', label: 'Overview' },
    { id: 'tab2', label: 'Controls', count: 93 },
    { id: 'tab3', label: 'Evidence' },
  ];

  return (
    <div className="space-y-8">
      <PageHeader
        title="Component library"
        subtitle="All components from @company/ui-core rendered with Clearpath's theme"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h4 className="font-medium text-text-primary mb-4">Metric rings</h4>
          <div className="flex items-center justify-around">
            <MetricRing value={87} label="Score" size="md" variant="success" />
            <MetricRing value={64} label="Progress" size="md" variant="warning" />
            <MetricRing value={23} label="Risk" size="md" variant="error" />
          </div>
        </Card>

        <Card>
          <h4 className="font-medium text-text-primary mb-4">Progress bars</h4>
          <div className="space-y-3">
            <ProgressBar value={92} label="ISO 27001" showValue variant="success" />
            <ProgressBar value={64} label="NIST CSF" showValue variant="warning" />
            <ProgressBar value={30} label="HIPAA" showValue variant="error" />
          </div>
        </Card>

        <Card>
          <h4 className="font-medium text-text-primary mb-4">Buttons</h4>
          <div className="flex flex-wrap gap-2">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Danger</Button>
          </div>
        </Card>

        <Card>
          <h4 className="font-medium text-text-primary mb-4">Badges</h4>
          <div className="flex flex-wrap gap-2">
            <Badge variant="success">Compliant</Badge>
            <Badge variant="warning">Partial</Badge>
            <Badge variant="danger">Non-compliant</Badge>
            <Badge variant="neutral">Not started</Badge>
            <Badge variant="brand">In progress</Badge>
          </div>
        </Card>

        <Card>
          <h4 className="font-medium text-text-primary mb-4">Tabs</h4>
          <Tabs tabs={demoTabs} activeTab={tabDemo} onTabChange={setTabDemo} />
          <div className="mt-3">
            <Tabs tabs={demoTabs} activeTab={tabDemo} onTabChange={setTabDemo} variant="pills" />
          </div>
        </Card>

        <Card>
          <h4 className="font-medium text-text-primary mb-4">Form inputs</h4>
          <div className="space-y-3">
            <Input label="Control name" placeholder="e.g. Access control policy" />
            <Select label="Framework" options={[{ value: 'iso', label: 'ISO 27001' }, { value: 'gdpr', label: 'GDPR' }]} placeholder="Select..." />
          </div>
        </Card>

        <Card>
          <h4 className="font-medium text-text-primary mb-4">Avatars & groups</h4>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Avatar name="Sarah Chen" size="lg" />
              <Avatar name="James M." size="md" />
              <Avatar name="A T" size="sm" />
            </div>
            <Divider />
            <AvatarGroup>
              <Avatar name="Sarah C." size="md" />
              <Avatar name="James M." size="md" />
              <Avatar name="Alex T." size="md" />
              <Avatar name="Priya P." size="md" />
            </AvatarGroup>
          </div>
        </Card>

        <Card>
          <h4 className="font-medium text-text-primary mb-4">Description list</h4>
          <DescriptionList
            columns={2}
            items={[
              { label: 'Framework', value: 'ISO 27001' },
              { label: 'Status', value: <Badge variant="success">Active</Badge> },
              { label: 'Last audit', value: 'Mar 15, 2024' },
              { label: 'Controls', value: '93 total' },
            ]}
          />
        </Card>

        <Card>
          <h4 className="font-medium text-text-primary mb-4">Toggles</h4>
          <div className="space-y-3">
            <Toggle checked={true} onChange={() => {}} label="Auto-reminders" description="Send weekly reminders for overdue tasks" />
            <Toggle checked={false} onChange={() => {}} label="Slack integration" description="Post updates to #compliance channel" />
          </div>
        </Card>

        <Card>
          <h4 className="font-medium text-text-primary mb-4">Empty state</h4>
          <EmptyState
            title="No evidence uploaded"
            description="Upload documents to track compliance evidence for this control."
            action={<Button size="sm">Upload evidence</Button>}
          />
        </Card>
      </div>
    </div>
  );
}

// --- Main App ---
type Page = 'overview' | 'frameworks' | 'tasks' | 'reports' | 'components';

export default function App() {
  const [page, setPage] = useState<Page>('overview');
  const [modalOpen, setModalOpen] = useState(false);

  const hrefMap: Record<Page, string> = { overview: '/', frameworks: '/frameworks', tasks: '/tasks', reports: '/reports', components: '/components' };

  return (
    <AppShell
      logo={<Logo />}
      appName="Clearpath"
      navItems={navItems}
      activeHref={hrefMap[page]}
    >
      {page === 'overview' && <OverviewPage />}
      {page === 'frameworks' && <FrameworksPage />}
      {page === 'tasks' && <TasksPage />}
      {page === 'reports' && <ReportsPage />}
      {page === 'components' && <ComponentsPage />}

      {/* Demo nav */}
      <div className="mt-8 flex flex-wrap gap-2">
        <Button variant="ghost" size="sm" onClick={() => setPage('overview')}>Overview</Button>
        <Button variant="ghost" size="sm" onClick={() => setPage('frameworks')}>Frameworks</Button>
        <Button variant="ghost" size="sm" onClick={() => setPage('tasks')}>Tasks</Button>
        <Button variant="ghost" size="sm" onClick={() => setPage('reports')}>Reports</Button>
        <Button variant="ghost" size="sm" onClick={() => setPage('components')}>Components</Button>
        <Button variant="ghost" size="sm" onClick={() => setModalOpen(true)}>Modal</Button>
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Complete task"
        footer={
          <>
            <Button variant="secondary" size="sm" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button size="sm" onClick={() => setModalOpen(false)}>Mark complete</Button>
          </>
        }
      >
        <Stack gap="md">
          <p className="text-sm text-text-secondary">
            This task will be marked as complete. Upload evidence to support your compliance claim.
          </p>
          <Input label="Evidence notes" placeholder="Describe the evidence..." />
          <Select
            label="Evidence type"
            options={[
              { value: 'document', label: 'Document' },
              { value: 'screenshot', label: 'Screenshot' },
              { value: 'audit-log', label: 'Audit log' },
            ]}
            placeholder="Select type..."
          />
        </Stack>
      </Modal>
    </AppShell>
  );
}
