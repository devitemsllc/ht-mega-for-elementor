/**
 * WordPress dependencies
 */
 import { __ } from '@wordpress/i18n';
 import { Dashicon } from '@wordpress/components';

 export const HTML_TAGS = [
    { label: __('H1', 'htmega-addons'), value: 'h1' },
    { label: __('H2', 'htmega-addons'), value: 'h2' },
    { label: __('H3', 'htmega-addons'), value: 'h3' },
    { label: __('H4', 'htmega-addons'), value: 'h4' },
    { label: __('H5', 'htmega-addons'), value: 'h5' },
    { label: __('H6', 'htmega-addons'), value: 'h6' },
    { label: __('P', 'htmega-addons'), value: 'p' },
    { label: __('div', 'htmega-addons'), value: 'div' },
    { label: __('span', 'htmega-addons'), value: 'span' }
];

 export const DEFAULT_COLORS = [
    { name: 'Black', color: '#000000' },
    { name: 'Orange', color: '#FF6900' },
    { name: 'Vivid Red', color: '#CF2E2E' },
    { name: 'Pink', color: '#F78DA7' },
    { name: 'White', color: '#FFFFFF' },
    { name: 'Blue', color: '#8ED1FC' }
];

export const BORDER_STYLES = [
    { label: __("None", 'htmega-addons'), value: 'none' },
    { label: __("Solid", 'htmega-addons'), value: 'solid' },
    { label: __("Double", 'htmega-addons'), value: 'double' },
    { label: __("Dotted", 'htmega-addons'), value: 'dotted' },
    { label: __("Dashed", 'htmega-addons'), value: 'dashed' },
    { label: __("Groove", 'htmega-addons'), value: 'groove' },
    { label: __("Inset", 'htmega-addons'), value: "inset" },
	{ label: __("Outset", 'htmega-addons'), value: "outset" },
	{ label: __("Ridge", 'htmega-addons'), value: "ridge" }
];

export const FILTER_BY = [
    { label: __('Recent Products', 'htmega-addons'), value: 'recent' },
    { label: __('Featured Products', 'htmega-addons'), value: 'featured' },
    { label: __('Best Selling Products', 'htmega-addons'), value: 'best_selling' },
    { label: __('Sale Products', 'htmega-addons'), value: 'sale' },
    { label: __('Top Rated Products', 'htmega-addons'), value: 'top_rated' },
    { label: __('Mixed order Products', 'htmega-addons'), value: 'mixed_order' },
];

export const ORDER = [
    { label: __('Descending', 'htmega-addons'), value: 'DESC' },
    { label: __('Ascending', 'htmega-addons'), value: 'ASC' },
];

export const ORDER_BY = [
    { label: __('None', 'htmega-addons'), value: 'none' },
    { label: __('ID', 'htmega-addons'), value: 'ID' },
    { label: __('Date', 'htmega-addons'), value: 'date' },
    { label: __('Name', 'htmega-addons'), value: 'name' },
    { label: __('Title', 'htmega-addons'), value: 'title' },
    { label: __('Comment count', 'htmega-addons'), value: 'comment_count' },
    { label: __('Random', 'htmega-addons'), value: 'rand' }
];

export const ALIGNMENT = [
	{ label: __(<Dashicon icon={"editor-alignleft"} />), value: "left" },
	{ label: __(<Dashicon icon={"editor-aligncenter"} />), value: "center" },
	{ label: __(<Dashicon icon={"editor-alignright"} />), value: "right" },
	{ label: __(<Dashicon icon={"editor-justify"} />), value: "justify" }
];

export const RESPONSIVE_COLUMNS = [
	{ label: __(<Dashicon icon={"desktop"} />), value: "desktop" },
	{ label: __(<Dashicon icon={"laptop"} />), value: "laptop" },
	{ label: __(<Dashicon icon={"tablet"} />), value: "tablet" },
	{ label: __(<Dashicon icon={"smartphone"} />), value: "mobile" }
];