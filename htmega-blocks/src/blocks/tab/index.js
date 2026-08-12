/**
 * Internal dependencies
 */
import edit from './edit';
import metadata from './block.json';
import './style.scss';

/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';
import { Icon } from '@wordpress/components';
import { InnerBlocks } from '@wordpress/block-editor';

import { TfiLayoutTab } from 'react-icons/tfi'

/**
 * Block constants
 */
const { name, category, example, attributes } = metadata;

const settings = {
    title: __( 'HT: Tabs', 'htmega-addons' ),
    description: __( 'Organize your content into distinct tabs for easy display.', 'htmega-addons' ),
    icon: <Icon icon={ TfiLayoutTab } />,
    keywords: [
        __( 'tabs', 'htmega-addons' ),
        __( 'tab', 'htmega-addons' ),
        __( 'htmega', 'htmega-addons' ),
    ],
    supports: {},
    example,
    attributes,
    edit,
    save: () => {
      return <InnerBlocks.Content/>
    },
};

export { name, category, metadata, settings };