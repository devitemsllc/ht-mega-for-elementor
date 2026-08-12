import brandImage from '@assets/images/brand.svg';
import previewImage from '@assets/images/preview/brands.png';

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
 import { Button } from '@wordpress/components';

 /**
 * External dependencies
 */
 import styled from "styled-components";
 import Slick from "react-slick";

 /**
  * Block edit function
  */
const Edit = ( props ) => {
	const { className, attributes, isSelected, setAttributes, clientId } = props;
	const { blockUniqId } = attributes;
	setAttributes( { blockUniqId: clientId } )
	
	if(attributes.preview) {
		return <img src={previewImage} alt='Brands' width='100%' />
	}

	/**
	 * Slick Slider options
	 */
	const NextArrow = ( props ) => {
		const { className, style, onClick } = props;
		return (
			<Button className={ className } style={ { ...style, display: "flex" } } onClick={ onClick } >
				<span className="dashicons dashicons-arrow-right-alt2"></span>
			</Button>
		);
	}
	const PrevArrow = ( props ) => {
		const { className, style, onClick } = props;
		return (
			<Button className={ className } style={ { ...style, display: "flex" } } onClick={ onClick } >
				<span className="dashicons dashicons-arrow-left-alt2"></span>
			</Button>
		);
	}
	const sliderSettings = {
		dots: attributes.dots,
		infinite: true,
		fade: false,
		speed: attributes.animationSpeed,
		slidesToShow: attributes.sliderItems,
		slidesToScroll: attributes.scrollColumns,
		autoplay: attributes.autoplay,
		autoplaySpeed: attributes.autoplaySpeed,
		pauseOnHover: attributes.pauseOnHover,
		arrows: attributes.arrows,
		nextArrow: <NextArrow />,
		prevArrow: <PrevArrow />,
		rtl: attributes.slIsrtl,
		responsive: [
			{
				breakpoint: attributes.tabletWidth,
				settings: {
					slidesToShow: attributes.tabletDisplayColumns,
					slidesToScroll: attributes.tabletScrollColumns,
				}
			},
			{
				breakpoint: attributes.mobileWidth,
				settings: {
					slidesToShow: attributes.mobileDisplayColumns,
					slidesToScroll: attributes.mobileScrollColumns,
				}
			}
		]
	};

	/**
	 * Class Control
	 */
	const { columns } = attributes;
	const rowClasses = classnames(
		className,
		`htmega-block-${blockUniqId}`,
		`htmega-brand`,
		`htmega-brand-${attributes.brandStyle}`,
		{ 'htmega-grid' : attributes.slider !== true },
		{ [`htmega-grid-col-${ columns['desktop'] }`] : columns['desktop'] && attributes.slider !== true },
		{ [`htmega-grid-col-tablet-${ columns['tablet'] }`] : columns['tablet'] && attributes.slider !== true },
		{ [`htmega-grid-col-mobile-${ columns['mobile'] }`] : columns['mobile'] && attributes.slider !== true },
		{ 'htmega-brand-carousel' : attributes.slider === true },
	);
	const BrandArea = styled.div`
		${attributes.itemSpace !== '' & attributes.itemSpace !== undefined && `gap: ${attributes.itemSpace}px;`}
	`;
	/**
	 * Brand Style Control
	 */
	const BrandItem = styled.div``;

	const brandsList = attributes.brandList.map( ( brand, index ) => {
		const link = brand.link || null,
			target = brand.newTab ? '_blank' : null,
			rel = brand.noFollow ? 'nofollow' : null;
		return (
			<BrandItem className='htmega-brand-item' key={index}>
				<a target={target} rel={rel}>
					{ brand.image.url ? <img src={ brand.image.url } alt={ brand.title } width={brand.image.width} height={brand.image.height} /> : <img src={ brandImage } alt="Brand Title" width={300} height={300} /> }
				</a>
			</BrandItem>
		);
	} );

	const allCss = cssCreator(attributes, props.name, attributes.blockUniqId, true);
	return (
		<Fragment>
			{ isSelected && ( <Inspector attributes={attributes} setAttributes={setAttributes} /> ) }
			{ attributes.slider === true ? 
				<Slick {...sliderSettings} className={ rowClasses + ' htmega-slick-slider' }>{ brandsList }</Slick> : 
				<BrandArea className={ rowClasses }>{brandsList}</BrandArea>
			}
			<style>
				{allCss}
			</style>
		</Fragment>
	);
}
export default Edit;