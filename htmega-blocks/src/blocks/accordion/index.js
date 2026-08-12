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

import { MdOutlineViewDay } from 'react-icons/md'

/**
 * Block constants
 */
const { name, category, example, attributes } = metadata;

const settings = {
    title: __( 'HT: Accordion', 'htmega-addons' ),
    description: __( 'Add accordions to your page.', 'htmega-addons' ),
    icon: <Icon icon={ MdOutlineViewDay } />,
    keywords: [
        __( 'accordion', 'htmega-addons' ),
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