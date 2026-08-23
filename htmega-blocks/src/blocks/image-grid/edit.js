import imageGridDefaultImage from '@assets/images/team.jpg';
import previewImage from '@assets/images/preview/image-grid.png';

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
		return <img src={previewImage} alt='Image Grid' width='100%' />
	}
	
	/**
	 * Class Control
	 */
	const { columns } = attributes;
	const rowClasses = classnames(
		className,
		`htmega-block-${blockUniqId}`,
		`htmega-image-grid`,
		`htmega-image-grid-${attributes.imageGridStyle}`,
		'htmega-grid',
		{ 'htmega-no-gutters' : attributes.noGutter === true },
		{ [`htmega-grid-col-${ columns['desktop'] }`] : columns['desktop'] },
		{ [`htmega-grid-col-tablet-${ columns['tablet'] }`] : columns['tablet'] },
		{ [`htmega-grid-col-mobile-${ columns['mobile'] }`] : columns['mobile'] }
	);

	const ImageGridArea = styled.div``;

	/**
	 * ImageGrid Style Control
	 */
	const ImageGridItem = styled.div``;
	const ImageGridItemThumbnail = styled.div``;
	const ImageGridItemTitle = styled.h2``;
	const ImageGridItemLink = styled.a``;

	const imageGridsList = attributes.imageGridList.map( ( item, index ) => {
		const link = item.link || null,
			target = item.newTab ? '_blank' : null,
			rel = item.noFollow ? 'nofollow' : null,
			image = {
				id: item.image.id,
				url: item.image.url || imageGridDefaultImage,
				width: item.image.width || 350,
				height: item.image.height || 350,
			}
		return (
			<ImageGridItem className='htmega-image-grid-item' key={index}>
				<ImageGridItemThumbnail href={link} target={target} rel={rel} className='htmega-image-grid-item-thumbnail'>
					<img src={ image.url } alt={ item.title } width={image.width} height={image.height} />
				</ImageGridItemThumbnail>
				<div className='htmega-image-grid-item-content'>
					{item.title !== '' && <ImageGridItemTitle className='htmega-image-grid-item-title'>{item.title}</ImageGridItemTitle>}
					{item.desc !== '' && <p className='htmega-image-grid-item-desc'>{item.desc}</p>}
					{attributes.linkText && attributes.linkText !== '' && item.link && item.link !== '' && <a target={target} rel={rel} className='htmega-image-grid-item-link'>
						{attributes.linkText}
					</a>}
				</div>
			</ImageGridItem>
		);
	} );

	const allCss = cssCreator(attributes, name, attributes.blockUniqId, true);
	return (
		<Fragment>
			{ isSelected && ( <Inspector attributes={attributes} setAttributes={setAttributes} /> ) }
			<ImageGridArea className={ rowClasses }>{imageGridsList}</ImageGridArea>
			<style>
				{allCss}
			</style>
		</Fragment>
	);
}
export default Edit;