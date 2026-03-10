import { escape, xml_escape, escape_once, newline_to_br, strip_html } from './html'
import { abs, at_least, at_most, ceil, divided_by, floor, minus, plus, modulo, times, round } from './math'
import { url_decode, url_encode, cgi_escape, uri_escape, slugify } from './url'
import { join, last, first, reverse, sort, sort_natural, size, map, sum, compact, concat, push, unshift, pop, shift, slice, where, reject, where_exp, reject_exp, group_by, group_by_exp, has, has_exp, find_index, find_index_exp, find, find_exp, uniq, sample } from './array'
import { date, date_to_xmlschema, date_to_rfc822, date_to_string, date_to_long_string } from './date'
import { append, prepend, lstrip, downcase, upcase, remove, remove_first, remove_last, rstrip, split, strip, strip_newlines, capitalize, replace, replace_first, replace_last, truncate, truncatewords, normalize_whitespace, number_of_words, array_to_sentence_string } from './string'
import { base64_encode, base64_decode } from './base64'
import misc from './misc'
import { FilterImplOptions } from '../template'

export const filters: Record<string, FilterImplOptions> = {
  escape, xml_escape, escape_once, newline_to_br, strip_html,
  abs, at_least, at_most, ceil, divided_by, floor, minus, plus, modulo, times, round,
  url_decode, url_encode, cgi_escape, uri_escape, slugify,
  join, last, first, reverse, sort, sort_natural, size, map, sum, compact, concat, push, unshift, pop, shift, slice, where, reject, where_exp, reject_exp, group_by, group_by_exp, has, has_exp, find_index, find_index_exp, find, find_exp, uniq, sample,
  date, date_to_xmlschema, date_to_rfc822, date_to_string, date_to_long_string,
  append, prepend, lstrip, downcase, upcase, remove, remove_first, remove_last, rstrip, split, strip, strip_newlines, capitalize, replace, replace_first, replace_last, truncate, truncatewords, normalize_whitespace, number_of_words, array_to_sentence_string,
  base64_encode, base64_decode,
  ...misc
}
