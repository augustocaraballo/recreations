import { Fragment } from 'react'
import { requests, stageStyles, stateStyles } from '@/data/backoffice'
import { es } from '@/i18n/es'
import { Badge } from '@/system/Badge'
import { Table, TableCell, TableHead, TableRow, TwoLineCell } from '@/system/Table'
import { snippet } from './data'
import { coverColors } from './values'

// The JSON of request a41f-90c2, dark (c3-snippet). Keys, values and punctuation each in
// their color; every value, with its quotes, is its own element (#value-<key>).
export function Snippet() {
  const p = (text: string) => <span style={{ color: coverColors.codePunctuation }}>{text}</span>
  return (
    <pre
      className="m-0 rounded-[12px] px-6 py-5 font-code text-[15px] leading-6"
      style={{ background: coverColors.ink, color: coverColors.codeKey }}
    >
      {p('{')}
      {'\n'}
      {snippet.map((entry, i) => (
        <Fragment key={entry.key}>
          {'  '}
          {p('"')}
          <span>{entry.key}</span>
          {p('": ')}
          {'array' in entry && p('[')}
          <span id={`value-${entry.key}`} style={{ color: coverColors.codeValue }}>
            {p('"')}
            <span>{entry.value}</span>
            {p('"')}
          </span>
          {'array' in entry && p(']')}
          {i < snippet.length - 1 && p(',')}
          {'\n'}
        </Fragment>
      ))}
      {p('}')}
    </pre>
  )
}

// The column widths of the table in c3-backoffice-chile, measured in Chrome (784.75 px in
// all). Fixed, so emptying the a41f-90c2 row moves no column between the two states.
const columnWidths = [118.859375, 205.9375, 177.390625, 110.796875, 171.765625]
const tableWidth = columnWidths.reduce((a, b) => a + b)
const target = 'a41f-90c2'

// The table of c3-backoffice-chile alone (c3-tabla), in Spanish in both languages: header
// and the five rows of base A2. With `filled` false, the a41f-90c2 row keeps its height
// and border but its cells are empty; each of its cells is its own element.
export function RequestsTable({ filled }: { filled: boolean }) {
  const bo = es.backoffice
  const list = bo.list
  return (
    <div className="bg-white" style={{ width: tableWidth }}>
      <Table className="table-fixed">
        <colgroup>
          {columnWidths.map((width, i) => (
            <col key={i} style={{ width }} />
          ))}
        </colgroup>
        <thead>
          <tr>
            <TableHead>{list.columns.requestId}</TableHead>
            <TableHead>{list.columns.applicant}</TableHead>
            <TableHead>{list.columns.product}</TableHead>
            <TableHead>{list.columns.stage}</TableHead>
            <TableHead>{list.columns.state}</TableHead>
          </tr>
        </thead>
        <tbody>
          {requests.slice(0, 5).map((request) => {
            const [first, ...rest] = request.product
            const stage = stageStyles[request.stage]
            const state = stateStyles[request.state]
            const isTarget = request.requestId === target
            const show = !isTarget || filled
            const cell = (key: string) => (isTarget ? { id: `cell-${key}` } : {})
            return (
              <TableRow key={request.requestId} twoLine className="hover:bg-transparent">
                <TableCell {...cell('requestId')}>{show && request.requestId}</TableCell>
                <TableCell {...cell('applicant')}>
                  {show && <TwoLineCell primary={request.applicantName} secondary={request.applicantDocument} />}
                </TableCell>
                <TableCell {...cell('product')}>
                  {show && bo.products[first]}
                  {show && rest.length > 0 && ` +${rest.length}`}
                </TableCell>
                <TableCell {...cell('stage')}>
                  {show && (
                    <Badge color={stage.color} emphasis={stage.emphasis}>
                      {bo.stages[request.stage]}
                    </Badge>
                  )}
                </TableCell>
                <TableCell {...cell('state')}>
                  {show && (
                    <Badge color={state.color} emphasis={state.emphasis}>
                      {bo.states[request.state]}
                    </Badge>
                  )}
                </TableCell>
              </TableRow>
            )
          })}
        </tbody>
      </Table>
    </div>
  )
}
