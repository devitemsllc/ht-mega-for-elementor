import defaultSeparator from '@assets/images/section-heading-separator.png';
import previewImage from '@assets/images/preview/section-title.png';

/**
 * Internal dependencies
 */
import Inspector from './inspector';
import {cssCreator} from '@utils/css-creator';
/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';
import { Fragment  } from '@wordpress/element';
/**
 * External dependencies
 */
import styled from "styled-components";

import classnames from 'classnames';

/**
 * Block edit function
 */
const Edit = ({name, className, attributes, setAttributes, clientId}) => {
	setAttributes({ blockUniqId: clientId })

	if(attributes.preview) {
		return <img src={previewImage} alt='Section Title' width='100%' />
	}

	/**
	 * Class Control
	 */
	const headingClasses = classnames(
		className,
		`htmega-block-${attributes.blockUniqId}`,
		'htmega-section-heading',
		`htmega-section-heading-${attributes.style}`
	);
	const placeholderClasses = classnames(
		'htmega-section-heading-placeholder',
		{ [`htmega-section-heading-placeholder-${attributes.placeholderVPosition}`] : attributes.placeholderVPosition !== ''},
		{ [`htmega-section-heading-placeholder-${attributes.placeholderHPosition}`] : attributes.placeholderHPosition !== ''}
	);

	/**
	 * Section Title Style Control
	 */
	const Heading = styled.div``;
	const Title = styled.h2``
	const Description = styled.div``

	const titleSeparator = <span className='htmega-section-heading-separator htmega-section-heading-title-separator'>
		<span className='htmega-section-heading-separator-bar'>
			{attributes.titleSeparatorImage.url !== '' ? <img src={attributes.titleSeparatorImage.url} /> : <img src={defaultSeparator} /> }
		</span>
	</span>
	const subTitleSeparator = <span className='htmega-section-heading-separator htmega-section-heading-sub-title-separator'>
		<span className='htmega-section-heading-separator-bar'>
			{attributes.subTitleSeparatorImage.url !== '' ? <img src={attributes.subTitleSeparatorImage.url} /> : <img src={defaultSeparator} />}
		</span>
	</span>
	const descriptionSeparator = <span className='htmega-section-heading-separator htmega-section-heading-description-separator'>
		<span className='htmega-section-heading-separator-bar'>
			{attributes.descriptionSeparatorImage.url !== '' ? <img src={attributes.descriptionSeparatorImage.url} /> : <img src={defaultSeparator} />}
		</span>
	</span>
		
	const allCss = cssCreator(attributes, name, attributes.blockUniqId, true);
	return (
		<Fragment>
			<Inspector attributes={attributes} setAttributes={setAttributes} />
			<Heading className={headingClasses}>
				{attributes.showPlaceholder && <span className={placeholderClasses}>{attributes.placeholder}</span>}
				
				{attributes.showSubTitle && (attributes.subTitlePosition === 'before' || attributes.subTitlePosition === '') && <Fragment>
					{attributes.subTitleSeparator && attributes.subTitleSeparatorPosition === 'before' && subTitleSeparator}
					<span className='htmega-section-heading-sub-title'>{attributes.subTitle}</span>
					{attributes.subTitleSeparator && (attributes.subTitleSeparatorPosition === 'after' || attributes.subTitleSeparatorPosition === '') && subTitleSeparator}
				</Fragment>}
				
				{attributes.showTitle && <Fragment>
					{attributes.titleSeparator && attributes.titleSeparatorPosition === 'before' && titleSeparator}
					<Title as={attributes.titleTag} dangerouslySetInnerHTML={{ __html: attributes.title }}  className='htmega-section-heading-title' />
					{attributes.titleSeparator && (attributes.titleSeparatorPosition === 'after' || attributes.titleSeparatorPosition === '') && titleSeparator}
				</Fragment>}

				{attributes.showSubTitle && attributes.subTitlePosition === 'after' && <Fragment>
					{attributes.subTitleSeparator && attributes.subTitleSeparatorPosition === 'before' && subTitleSeparator}
					<span className='htmega-section-heading-sub-title'>{attributes.subTitle}</span>
					{attributes.subTitleSeparator && (attributes.subTitleSeparatorPosition === 'after' || attributes.subTitleSeparatorPosition === '') && subTitleSeparator}
				</Fragment>}

				{attributes.showDescription && <Fragment>
					{attributes.descriptionSeparator && attributes.descriptionSeparatorPosition === 'before' && descriptionSeparator}
					<Description dangerouslySetInnerHTML={{ __html: attributes.description }} className='htmega-section-heading-description' />
					{attributes.descriptionSeparator && (attributes.descriptionSeparatorPosition === 'after' || attributes.descriptionSeparatorPosition === '') && descriptionSeparator}
				</Fragment>}
			</Heading>
			<style>
				{allCss}
			</style>
		</Fragment>
	);
}
export default Edit;
