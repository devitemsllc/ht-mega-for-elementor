/**
 * Internal dependencies
 */
import Edit from './edit';
import metadata from './block.json';
import './style.scss';

/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';
import { Icon } from '@wordpress/components';
import { InnerBlocks } from '@wordpress/block-editor';
import { buttons } from '@wordpress/icons';

/**
 * Block constants
 */
const { name, category, example, attributes } = metadata;

const settings = {
    title: __( 'HT: Buttons', 'htmega-addons' ),
    description: __( 'This block allows you to add multiple buttons to your page.', 'htmega-addons' ),
    icon: <Icon icon={ buttons } />,
    keywords: [
        __( 'buttons', 'htmega-addons' ),
        __( 'button', 'htmega-addons' ),
        __( 'link', 'htmega-addons' ),
        __( 'htmega', 'htmega-addons' ),
    ],
    supports: {},
    example,
    attributes,
    edit: Edit,
    save: () => {
        return <InnerBlocks.Content/>
    },
};

export { name, category, metadata, settings };