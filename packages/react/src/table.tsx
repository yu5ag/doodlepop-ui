'use client'

import type { Key, ReactNode } from 'react'
import type { ElementProps } from './props.js'
import type { Tone } from './palette.js'

export type TableColumn<Row> = {
  key: string
  header: ReactNode
  cell: (row: Row, index: number) => ReactNode
  footer?: ReactNode
  align?: 'start' | 'center' | 'end'
}

export type TableProps<Row> = ElementProps<'table'> & {
  label: string
  hideLabel?: boolean
  columns: readonly TableColumn<Row>[]
  rows: readonly Row[]
  rowKey: (row: Row, index: number) => Key
  tone?: Tone
  rootProps?: ElementProps<'div'>
}

export function Table<Row>({ label, hideLabel = false, columns, rows, rowKey, tone = 'lemon', rootProps,
  className = '', ...props }: TableProps<Row>) {
  function cells(content: (column: TableColumn<Row>) => ReactNode) {
    return columns.map((column, i) => {
      if (i === 0) return <th key={column.key} scope="row" data-align={column.align}>{content(column)}</th>
      return <td key={column.key} data-align={column.align}>{content(column)}</td>
    })
  }
  return <div {...rootProps} className={'dp-table-root ' + (rootProps?.className ?? '')} data-dp-tone={tone}>
    <table aria-label={hideLabel ? label : undefined} {...props} className={'dp-table ' + className}>
      {!hideLabel && <caption>{label}</caption>}
      <thead>
        <tr>{columns.map(column => <th key={column.key} scope="col" data-align={column.align}>{column.header}</th>)}</tr>
      </thead>
      <tbody>{rows.map((row, index) => <tr key={rowKey(row, index)}>{cells(column => column.cell(row, index))}</tr>)}</tbody>
      {columns.some(column => column.footer != null) && <tfoot><tr>{cells(column => column.footer)}</tr></tfoot>}
    </table>
  </div>
}
