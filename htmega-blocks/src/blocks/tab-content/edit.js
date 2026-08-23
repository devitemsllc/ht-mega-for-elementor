/**
 * Internal dependencies
 */

/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';
import classnames from 'classnames';
/**
 * External dependencies
 */
import styled from "styled-components";
import { InnerBlocks } from '@wordpress/block-editor';
import { select } from '@wordpress/data';
import { useEffect } from '@wordpress/element';

/**
 * Block edit function
 */
const Edit = (props) => {
	const {className, attributes, setAttributes, clientId} = props;
	setAttributes({ blockUniqId: clientId })

	useEffect(() => {
		const {getBlockRootClientId, getBlockAttributes} = select('core/block-editor');

		const rootBlockId = getBlockRootClientId(clientId);
		const rootBlockAttrs = getBlockAttributes(rootBlockId);

		setAttributes({tabActive: rootBlockAttrs.tabActive});
	}, []);

	/**
	 * Class Control
	 */
	const rowClasses = classnames(
		className,
		'htmega-tab-pane'
	);

	/**
	 * Tab Content Style Control
	 */
	const TabContent = styled.div``;

	return (
		<TabContent className={rowClasses} style={{display: attributes.id === attributes.tabActive ? 'block' : 'none'}}>
			<InnerBlocks template={[
				['core/heading', { content: 'Quickly create Tab Block' }],
				['core/paragraph', { content: 'The Gutenberg tab block is a powerful and versatile way to create a tabbed interface for your website. Tabs are an excellent way to add navigation and content categorization to your site.' }]
			]}
			/>
		</TabContent>
	);
}
export default Edit;