import { CRM } from './CRM'
import { HR } from './HR'
import { Finance } from './Finance'
import { Documents } from './Documents'
import { Warehouse } from './Warehouse'

export const scenarios = [
  ['CRM', CRM], ['HR', HR], ['Финансы', Finance], ['Документы', Documents], ['Склад', Warehouse],
] as const
