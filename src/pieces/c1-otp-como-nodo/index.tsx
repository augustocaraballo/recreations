import { FlowArrowIcon, StackIcon } from '@phosphor-icons/react'
import { useState } from 'react'
import { BankScope } from '@/bank/BankScope'
import { Scaled } from '@/bank/Scaled'
import { screens } from '@/bank/screens'
import { accountFlow, nodeIssues, type Flow, type FlowKey, type FlowNode } from '@/data/fleet'
import { t } from '@/i18n'
import { AppHeader } from '@/system/AppHeader'
import { AppShell } from '@/system/AppShell'
import { FlowCanvas } from '@/system/canvas/FlowCanvas'
import { nodeBox, screenSize } from '@/system/canvas/geometry'
import { FleetFooter } from '@/system/FleetFooter'
import { FleetSidebar } from '@/system/FleetSidebar'
import { SegmentedControl } from '@/system/SegmentedControl'
import { ViewHeader } from '@/system/ViewHeader'
import { AddNodeMenu } from './AddNodeMenu'
import { FlowNodePanel, type Issue } from './FlowNodePanel'

// The same frame as c1-flujo-en-fleet-ui.
export const frame = { height: 676 }

const newId = 'node_07'
const otpIds = ['otp', 'otpScreen', 'otpError']
// Nothing inside the OTP takes a cable: its error path ends at the modal.
const innerIds = ['otpScreen', 'otpError']

// fleet.md §4 without the OTP subflow: ScreenRegister's output and ScreenEvaluation's
// input are free, with the gap between them.
const initialFlow: Flow = {
  nodes: accountFlow.nodes.filter((node) => !otpIds.includes(node.id)),
  edges: accountFlow.edges.filter((edge) => !otpIds.includes(edge.from) && !otpIds.includes(edge.to)),
}

// The OTP subflow exactly as in c1-flujo-en-fleet-ui; its box is the new node.
const otpNodes = accountFlow.nodes
  .filter((node) => otpIds.includes(node.id))
  .map((node) => (node.id === 'otp' ? { ...node, id: newId } : node))
const otpEdges = accountFlow.edges.filter((edge) => otpIds.includes(edge.from) && otpIds.includes(edge.to))

// The view is centered on the gap, where the OTP box goes, so a new node lands there
// (fleet.md: in the middle of what you see) and the subflow grows from that same point.
const otpBox = nodeBox(accountFlow.nodes.find((node) => node.id === 'otp')!)
const gapCenter = { x: (otpBox.left + otpBox.right) / 2, y: (otpBox.top + otpBox.bottom) / 2 }
// ScreenRegister, the gap and ScreenEvaluation side by side, with air.
const view = { center: gapCenter, scale: 0.75 }

// The empty node, its whole box (title and thumbnail) centered on the view.
const emptyNode: FlowNode = {
  id: newId,
  kind: 'empty',
  name: newId,
  x: gapCenter.x - screenSize.width / 2,
  cy: gapCenter.y + (screenSize.titleHeight + screenSize.gap) / 2,
}

// Video. The flow "Cuenta corriente para empresas" without its OTP step: the + adds a
// Flow node in the gap, the panel turns it into the OTP subflow (a Squad Identidad
// template), and two cables hook it between ScreenRegister and ScreenEvaluation.
export default function OtpAsNode() {
  const fleet = t.fleet
  const [flow, setFlow] = useState(initialFlow)
  const [menuOpen, setMenuOpen] = useState(false)
  const [selected, setSelected] = useState<string | null>(null)
  const [picked, setPicked] = useState(false)
  // While the OTP grows into place.
  const [growing, setGrowing] = useState(false)

  function addFlowNode() {
    setMenuOpen(false)
    if (!flow.nodes.some((node) => node.id === newId)) setFlow({ ...flow, nodes: [...flow.nodes, emptyNode] })
    setSelected(newId)
  }

  // Only "OTP por SMS" is built; the other option stays unpicked.
  function pickFlow(key: FlowKey) {
    if (key !== 'otp' || picked) return
    setFlow({
      nodes: [...flow.nodes.filter((node) => node.id !== newId), ...otpNodes],
      edges: [...flow.edges, ...otpEdges],
    })
    setPicked(true)
    setGrowing(true)
  }

  const isFree = (id: string, end: 'from' | 'to') => !flow.edges.some((edge) => edge[end] === id)
  const issues = [
    !picked && { level: 'error', text: nodeIssues.noFlow(newId) },
    isFree(newId, 'to') && { level: 'warning', text: nodeIssues.noInput(newId) },
    isFree(newId, 'from') && { level: 'warning', text: nodeIssues.noOutput(newId) },
  ].filter((issue): issue is Issue => !!issue)

  return (
    <div className="flex flex-1 flex-col" style={{ height: frame.height - 32 }}>
      <AppShell
        header={<AppHeader logo={StackIcon} product={fleet.product} initials={t.account.initials} bank={t.account.bank} />}
        sidebar={<FleetSidebar />}
        mainClassName="flex flex-col p-0"
      >
        <ViewHeader title={fleet.flowTitle} icon={FlowArrowIcon}>
          <SegmentedControl
            activeKey="design"
            options={[
              { key: 'settings', label: fleet.modes.settings },
              { key: 'design', label: fleet.modes.design },
            ]}
          />
        </ViewHeader>
        <FlowCanvas
          flow={flow}
          view={view}
          selectedId={selected}
          // Selection rule (pieces/c1-otp-como-nodo.md): only the new node has a panel
          // here; clicks on the others do nothing.
          onSelectNode={(id) => id === newId && setSelected(id)}
          onCanvasClick={() => setSelected(null)}
          // Free outputs to free inputs, never inside the OTP.
          connectable={{
            from: (id) => !innerIds.includes(id) && isFree(id, 'from'),
            to: (from, to) => to !== from && !innerIds.includes(to) && isFree(to, 'to'),
          }}
          onConnect={(from, to) => setFlow({ ...flow, edges: [...flow.edges, { from, to }] })}
          grow={
            growing
              ? { ids: otpNodes.map((node) => node.id), origin: gapCenter, onEnd: () => setGrowing(false) }
              : undefined
          }
          addMenu={{ open: menuOpen, onOpenChange: setMenuOpen, content: <AddNodeMenu onAddFlow={addFlowNode} /> }}
          panel={
            selected === newId && (
              <FlowNodePanel
                id={newId}
                flow={picked ? 'otp' : null}
                onPickFlow={pickFlow}
                issues={issues}
                onClose={() => setSelected(null)}
              />
            )
          }
          zoomable
          renderScreen={(name) => {
            const Screen = screens[name]
            return (
              <BankScope bank="norte">
                <Scaled width={screenSize.width}>
                  <Screen />
                </Scaled>
              </BankScope>
            )
          }}
        />
        <FleetFooter />
      </AppShell>
    </div>
  )
}
