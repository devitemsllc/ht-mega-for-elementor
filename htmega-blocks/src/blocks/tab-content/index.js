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

import { MdOutlineWebAsset } from 'react-icons/md'

/**
 * Block constants
 */
const { name, category, attributes } = metadata;

const settings = {
    title: __( 'HT: Tab Pane', 'htmega-addons' ),
    description: __( 'Display your content in a tab.', 'htmega-addons' ),
    icon: <Icon icon={ MdOutlineWebAsset } />,
    keywords: [
        __( 'tab pane', 'htmega-addons' ),
        __( 'tab content', 'htmega-addons' ),
        __( 'htmega', 'htmega-addons' ),
    ],
    supports: {
      align: ['wide','full'],
      inserter: false,
    },
    attributes,
    edit,
    save: () => {
      return <InnerBlocks.Content />
    },
};

export { name, category, metadata, settings };