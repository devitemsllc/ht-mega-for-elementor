import previewImage from '@assets/images/preview/tabs.png'

/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';
import { Fragment, useEffect } from '@wordpress/element';
import classnames from 'classnames';
import { dispatch, select } from '@wordpress/data';
import { InnerBlocks } from '@wordpress/block-editor';

/**
 * External dependencies
 */
import styled from "styled-components";

/**
 * Internal dependencies
 */
import Inspector from './inspector';
import {cssCreator} from '@utils/css-creator';

/**
 * Block edit function
 */
const Edit = ( props ) => {
	const { name, className, attributes, setAttributes, clientId } = props;
	setAttributes( { blockUniqId: clientId } )
	
	if(attributes.preview) {
		return <img src={previewImage} alt='Tabs' width='100%' />
	}

	const { updateBlockAttributes } = dispatch( 'core/block-editor' );
	const {
		getBlockHierarchyRootClientId,
		getSelectedBlockClientId,
		isSelected,
		getBlock,
	} = select( 'core/block-editor' );
	const rootClientId = getBlockHierarchyRootClientId( clientId );
	const selectedRootClientId = getBlockHierarchyRootClientId( getSelectedBlockClientId() );
	const isBlockSelected = isSelected || rootClientId === selectedRootClientId;

	useEffect(() => {
		resetTabOrder(attributes.tabActive);
	}, [ ] );

	const resetTabOrder = (tabActive) => {
		const block = getBlock( clientId );
		for ( let i = 0; i < block.innerBlocks.length; i++ ) {
			updateBlockAttributes(block.innerBlocks[i].clientId, {
				id: i,
				tabActive,
				activeTab: attributes.activeTab
			});
		}
	}
	const handleActiveTab = (tabActive) => {
		setAttributes({tabActive})
		resetTabOrder(tabActive);
	}

	/**
	 * Class & Styles
	 */
	const tabAreaClasses = classnames(
		className,
		`htmega-block-${attributes.blockUniqId}`,
		'htmega-tab',
		`htmega-tab-${attributes.style}`,
	);
	const TabArea = styled.div``;

	const allCss = cssCreator(attributes, name, attributes.blockUniqId, true);
	return (
		<Fragment>
			{isBlockSelected && (<Inspector { ...props } resetTabOrder={resetTabOrder} />)}
			<TabArea className={ tabAreaClasses }>
				<ul className='htmega-tab-nav'>
					{attributes.tabs.map((tab, index) => {
						return <li id={tab.id} key={index} className={`htmega-tab-nav-item ${attributes.tabActive === index ? 'htmega-tab-nav-item-active' : ''}`} onClick={() => handleActiveTab(index)} data-tab={index}>
							{tab.icon && tab.icon !== '' && !attributes.hideIcon && <span className={tab.icon}></span>}
							{tab.label}
						</li>
					})}
				</ul>
				<div className='htmega-tab-content'>
					<InnerBlocks
						allowedBlocks={ ['htmega/tab-content'] }
						template={[
							['htmega/tab-content', {id: 0}, [
								[ 'core/heading', { content: 'Quickly create Tab Block' } ],
								[ 'core/paragraph', { content: 'The Gutenberg tab block is a powerful and versatile way to create a tabbed interface for your website. Tabs are an excellent way to add navigation and content categorization to your site.' } ],
							]],
							['htmega/tab-content', {id: 1}, [
								[ 'core/heading', { content: 'Multiple types of Gutenberg Tabs' } ],
								[ 'core/paragraph', { content: 'The Gutenberg tab block is also helpful for creating sidebars or easy footers where users can find all the necessary links to navigate through your website easily.' } ],
							]],
							['htmega/tab-content', {id: 2}, [
								[ 'core/heading', { content: 'Tab Works on Mobile Devices' } ],
								[ 'core/paragraph', { content: 'HT Mega offers different type of tabs with different styles and fonts. You can choose a tab that suits your taste by looking at our gallery and selecting the one that best fits your needs.' } ],
							]]
						]}
					/>
				</div>
			</TabArea>
			<style>
				{allCss}
			</style>
		</Fragment>
	);
}
export default Edit;