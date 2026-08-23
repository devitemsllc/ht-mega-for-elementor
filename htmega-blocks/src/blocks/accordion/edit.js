import previewImage from '@assets/images/preview/accordion.png';

/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';
import { Fragment } from '@wordpress/element';
import { Button } from '@wordpress/components';
import classnames from 'classnames';
import { useDispatch, select } from '@wordpress/data';
import { createBlock } from '@wordpress/blocks';
import { InnerBlocks } from '@wordpress/block-editor';
import { plus } from '@wordpress/icons';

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
	const { className, attributes, setAttributes, clientId } = props;
	setAttributes( { blockUniqId: clientId } )
	
	if(attributes.preview) {
		return <img src={previewImage} alt='Accordion' width='100%' />
	}

	const { insertBlock } = useDispatch( 'core/block-editor' );
	const {
		getBlockHierarchyRootClientId,
		getSelectedBlockClientId,
		isSelected
	} = select( 'core/block-editor' );
	const rootClientId = getBlockHierarchyRootClientId( clientId );
	const selectedRootClientId = getBlockHierarchyRootClientId( getSelectedBlockClientId() );
	const isBlockSelected = isSelected || rootClientId === selectedRootClientId;

	const handleAddNewAccordion = ( ) => {
		const newBlock = createBlock( 'htmega/accordion-card' );
		insertBlock( newBlock, undefined, clientId ) ;
	};

	/**
	 * Class & Styles
	 */
	const accordionAreaClasses = classnames(
		className,
		`htmega-block-${attributes.blockUniqId}`,
		'htmega-accordion',
		`htmega-accordion-${attributes.style}`,
		`htmega-accordion-indicator-${attributes.iconAlignment}`,
		attributes.separator ? 'htmega-accordion-separator' : '',
	);
	const AccordionArea = styled.div`
		gap: 15px !important;
		& > .block-editor-inner-blocks {
			& > .block-editor-block-list__layout {
				display: flex;
				flex-wrap: wrap;
				flex-direction: column;
				& .components-text-control__input {
					background-color: transparent;
				}
			}
		}
	`;
	const AccordionAppend = styled.div`
		display: block;
		& .button-block-append {
			display: flex;
			border: 1px solid #1e1e1e;
			color: #1e1e1e;
			padding: 10px 30px !important;
			justify-content: center;
			align-items: center;
			height: auto;
			width: 100%;
			border-radius: 3px;
		}
	`;

	const allCss = cssCreator(attributes, props.name, attributes.blockUniqId, true);

	return (
		<Fragment>

			{isBlockSelected && (<Inspector { ...props } />)}

			<AccordionArea className={ accordionAreaClasses }>

				<InnerBlocks
					allowedBlocks={ ['htmega/accordion-card'] }
					template={[
						['htmega/accordion-card', {open: true}],
						['htmega/accordion-card'],
						['htmega/accordion-card']
					]}
				/>

				{isBlockSelected && (
					<AccordionAppend>
						<Button
							className="button-block-append"
							label={ __('Add Accordion Item', 'htmega-addons') }
							onMouseDown={ handleAddNewAccordion }
							icon={ plus }
						>
						</Button>
					</AccordionAppend>
				)}

			</AccordionArea>

			<style>
				{allCss}
			</style>

		</Fragment>
	);
}
export default Edit;