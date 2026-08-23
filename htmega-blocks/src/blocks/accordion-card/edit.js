/**
 * Internal dependencies
 */
import Inspector from './inspector';
/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';
import { Fragment } from '@wordpress/element';
import classnames from 'classnames';
/**
 * External dependencies
 */
import styled from "styled-components";
import { select, useSelect } from '@wordpress/data';
import { InnerBlocks } from '@wordpress/block-editor';

const anySelectedBlocks = ( blocks, selectedClientId ) => {
	return blocks.some((block) => {
		if (block.clientId === selectedClientId) return true;
		return anySelectedBlocks(block.innerBlocks, selectedClientId);
	});
};

/**
 * Block edit function
 */
const Edit = (props) => {
	const {className, attributes, setAttributes, clientId} = props;
	setAttributes({ blockUniqId: clientId })

	const {
		getBlocks,
		getSelectedBlockClientId,
	} = select( 'core/block-editor' );

	const { isEditing } = useSelect(() => {
		const selectedBlock = getSelectedBlockClientId();
		const anySelectedChildrenBlocks = anySelectedBlocks( getBlocks(clientId), selectedBlock );
		return {
			isEditing: getSelectedBlockClientId() === clientId || anySelectedChildrenBlocks,
		};
	});

	/**
	 * Class Control
	 */
	const rowClasses = classnames(
		className,
		'htmega-accordion-card',
		(isEditing || attributes.open) && 'htmega-accordion-card-active'
	);

	/**
	 * Accordion Style Control
	 */
	const AccordionCard = styled.div``;
	const AccordionHeader = styled.div``;
	const AccordionTitle = styled.h2`
		display: block;
		& .components-base-control__field {
			margin: 0;
			padding: 0;
		}
		& .components-text-control__input[type='text'] {
			font-size: 24px;

			margin: 0;
			padding: 0;

			border: none;
			&:focus {
				border: none;
				outline: none;
				box-shadow: none;
			}
		}
	`;
	const AccordionIndicator = styled.div``;
	const AccordionBody = styled.div``;
	const AccordionBodyInner = styled.div``;

	return (
		<Fragment>
			{ isEditing && ( <Inspector { ...props } /> ) }
			<AccordionCard className={rowClasses}>
				<AccordionHeader className='htmega-accordion-card-header'>
					<AccordionTitle className='htmega-accordion-card-title' as={attributes.titleTag}>
						{ attributes.title }
					</AccordionTitle>
					<AccordionIndicator className='htmega-accordion-card-indicator'>
						<span className={`inactive ${attributes.iconInActive}`}></span>
						<span className={`active ${attributes.iconActive}`}></span>
					</AccordionIndicator>
				</AccordionHeader>
				{(isEditing || attributes.open) &&
				<AccordionBody className='htmega-accordion-card-body'>
					<AccordionBodyInner className='htmega-accordion-card-body-inner'>
						<InnerBlocks template={[[ 'core/paragraph', { content: 'One of the latest technology trends that is shaping the world today is the Internet of Things (IoT). IoT refers to the connection of physical devices, vehicles, home appliances, and other items to the internet, allowing them to collect and exchange data.' } ]]}/>
					</AccordionBodyInner >
				</AccordionBody>
				}
			</AccordionCard>
		</Fragment>
	);
}
export default Edit;