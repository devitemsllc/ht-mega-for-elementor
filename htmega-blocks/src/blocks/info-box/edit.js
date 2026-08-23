import infoBoxDefaultImage from '@assets/images/info-box.png';
import previewImage from '@assets/images/preview/info-box.png';

/**
 * Internal dependencies
 */
import Inspector from './inspector';
import {cssCreator} from '@utils/css-creator';

/**
 * WordPress dependencies
 */
import classnames from 'classnames';
import { __ } from '@wordpress/i18n';
import { Fragment } from '@wordpress/element';

/**
 * External dependencies
 */
import styled from "styled-components";

/**
 * Block edit function
 */
const Edit = ( props ) => {
	const { name, className, attributes, isSelected, setAttributes, clientId } = props;
	const { blockUniqId } = attributes;
	setAttributes( { blockUniqId: clientId } )

	if(attributes.preview) {
		return <img src={previewImage} alt='Info Box' width='100%' />
	}

	const titleShapeSvg = <svg width="54" height="8" viewBox="0 0 67 10" fill="none" xmlns="http://www.w3.org/2000/svg">
	<path d="M1.5 9L5 2.5L9 8.5L12 2.5L15.5 8.5L17.25 5.5L19 2.5L23 8.5L26 2.5L30 8.5L33.5 2.5L37 8.5L40.5 2.5L44 8.5L47.5 2.5L51.5 8.5L55 2.5L58.5 8.5L62 2.5L65.5 9" stroke="currentColor" stroke-width="2"/>
	</svg>
	const boxShapeSvg = <svg width="420" height="80" viewBox="0 0 420 80" fill="none" xmlns="http://www.w3.org/2000/svg">
		<path d="M237.5 22.0285C336.459 -13.2178 395.788 3.86408 420 12.1733V79.9996H0V12.5C33.3219 37.6207 138.541 57.2749 237.5 22.0285Z" fill="currentColor" fill-opacity="0.3"/>
		<path d="M182.5 22.0285C83.5411 -13.2178 24.2123 3.86408 0 12.1733V79.9996H420V12C386.678 37.1207 281.459 57.2749 182.5 22.0285Z" fill="currentColor" fill-opacity="0.3"/>
	</svg>
	
	
	
	/**
	 * Class Control
	 */
	const { columns } = attributes;
	const rowClasses = classnames(
		className,
		`htmega-block-${blockUniqId}`,
		`htmega-info-box`,
		`htmega-info-box-${attributes.boxStyle}`,
		'htmega-grid',
		{ [`htmega-grid-col-${ columns['desktop'] }`] : columns['desktop'] },
		{ [`htmega-grid-col-tablet-${ columns['tablet'] }`] : columns['tablet'] },
		{ [`htmega-grid-col-mobile-${ columns['mobile'] }`] : columns['mobile'] }
	);
	const InfoBoxArea = styled.div``;

	/**
	 * InfoBox Style Control
	 */
	const InfoBoxItem = styled.div``;
	const InfoBoxItemTitle = styled.h2``;

	const infoBoxes = attributes.infoBoxList.map( ( item, index ) => {
		const link = item.link || null,
			target = item.newTab ? '_blank' : null,
			rel = item.noFollow ? 'nofollow' : null,
			image = {
				id: item.image.id,
				url: item.image.url || infoBoxDefaultImage,
				width: item.image.width || 150,
				height: item.image.height || 150,
			}
		return (
			<InfoBoxItem className='htmega-info-box-item' key={index}>
				<a target={target} rel={rel} className='htmega-info-box-item-thumbnail'>
					<img src={ image.url } alt={ item.title } width={image.width} height={image.height} />
				</a>
				<div className='htmega-info-box-item-content'>
					{item.title !== '' && <InfoBoxItemTitle as={attributes.titleTag} className='htmega-info-box-item-title'>
						<a target={target} rel={rel}>{item.title}</a>
						{attributes.boxStyle === '3' && <span className='htmega-info-box-item-title-shape'>{titleShapeSvg}</span>}
					</InfoBoxItemTitle>}
					{item.desc !== '' && <p className='htmega-info-box-item-desc'>{item.desc}</p>}
					{!attributes.hideButton && item.linkText && <div className='htmega-info-box-item-link'>
						<a target={target} rel={rel}>
							{item.linkText}
						</a>
					</div>}
				</div>
				{attributes.boxStyle === '4' && <div className='htmega-info-box-item-shape'>{boxShapeSvg}</div>}
			</InfoBoxItem>
		);
	} );

	const allCss = cssCreator(attributes, name, attributes.blockUniqId, true);
	return (
		<Fragment>
			{ isSelected && ( <Inspector attributes={attributes} setAttributes={setAttributes} /> ) }
			<InfoBoxArea className={ rowClasses }>{infoBoxes}</InfoBoxArea>
			<style>
				{allCss}
			</style>
		</Fragment>
	);
}
export default Edit;