import defaultImage from '@assets/images/testimonial.jpg';
import previewImage from '@assets/images/preview/testimonial.png';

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
import "../../assets/css/slick.min.css";
import Slick from "react-slick";

/**
 * Block edit function
 */
const Edit = ( props ) => {
	const { className, attributes, isSelected, setAttributes, clientId } = props;
	const { blockUniqId } = attributes;
	setAttributes( { blockUniqId: clientId } )
	
	if(attributes.preview) {
		return <img src={previewImage} alt='Testimonial' width='100%' />
	}

	const quoteIcon = <svg id="Icons" height="512" viewBox="0 0 74 74" width="512" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="m18.441 66.824a16.391 16.391 0 0 1 -16.373-16.373c0-.027 0-.055 0-.082 0-.054-.007-.135-.013-.242-.336-5.946.636-22 16.879-42.571a1 1 0 0 1 1.731.942c-.046.136-4.485 13.433-1.452 25.6a16.373 16.373 0 0 1 -.776 32.728zm-14.373-16.316a14.373 14.373 0 1 0 14.373-14.429 1 1 0 0 1 -.964-.735c-2.3-8.37-1.172-17.15-.029-22.478-12.884 18.048-13.693 31.824-13.392 37.149a4.231 4.231 0 0 1 .012.493z"/><path fill="currentColor" d="m55.627 66.824a16.391 16.391 0 0 1 -16.373-16.373c0-.027 0-.055 0-.082 0-.054-.007-.135-.013-.242-.336-5.946.636-22 16.879-42.571a1 1 0 0 1 1.731.942c-.046.136-4.485 13.433-1.452 25.6a16.373 16.373 0 0 1 -.776 32.728zm-14.373-16.316a14.373 14.373 0 1 0 14.373-14.429 1 1 0 0 1 -.964-.735c-2.3-8.37-1.172-17.15-.029-22.478-12.884 18.048-13.694 31.824-13.393 37.149a4.231 4.231 0 0 1 .013.493z"/></svg>
	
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
		`htmega-testimonials`,
		`htmega-testimonials-${attributes.testimonialStyle}`,
		{ 'htmega-grid' : attributes.slider !== true },
		{ [`htmega-grid-col-${ columns['desktop'] }`] : columns['desktop'] && attributes.slider !== true },
		{ [`htmega-grid-col-tablet-${ columns['tablet'] }`] : columns['tablet'] && attributes.slider !== true },
		{ [`htmega-grid-col-mobile-${ columns['mobile'] }`] : columns['mobile'] && attributes.slider !== true },
		{ 'htmega-testimonials-carousel' : attributes.slider === true },
	);
	const Testimonials = styled.div``;
	/**
	 * InfoBox Style Control
	 */
	const Testimonial = styled.div``;
	const TestimonialName = styled.h2``;
	const TestimonialRattingMarkup = (ratting) => {
		return <div className='htmega-testimonial-ratting'>
			<span className={`fa fa-star${ratting < 1 && ratting > 0 ? '-half-o' : ratting >= 1 ? '' : '-o'}`}></span>
			<span className={`fa fa-star${ratting > 1 && ratting < 2 ? '-half-o' : ratting >= 2 ? '' : '-o'}`}></span>
			<span className={`fa fa-star${ratting > 2 && ratting < 3 ? '-half-o' : ratting >= 3 ? '' : '-o'}`}></span>
			<span className={`fa fa-star${ratting > 3 && ratting < 4 ? '-half-o' : ratting >= 4 ? '' : '-o'}`}></span>
			<span className={`fa fa-star${ratting > 4 && ratting < 5 ? '-half-o' : ratting >= 5 ? '' : '-o'}`}></span>
		</div>
	}

	const TestimonialItems = attributes.testimonials.map( ( item, index ) => {
		const image = {
				id: item.image.id || '',
				url: item.image.url || defaultImage,
				width: item.image.width || 150,
				height: item.image.height || 150,
			}
		return (
			<Testimonial key={index} className={`htmega-testimonial htmega-testimonial-${attributes.testimonialStyle}`}>
				<div className='htmega-testimonial-inner'>
					<div className='htmega-testimonial-hover'></div>

					{attributes.testimonialStyle === '5' && <div className='htmega-testimonial-thumbnail-ratting-wrap'>
						{attributes.showThumbnail && <div className='htmega-testimonial-thumbnail'>
							<img src={ image.url } alt={ item.title } width={image.width} height={image.height} />
						</div>}
						{attributes.showRatting && (attributes.testimonialStyle === '1' || attributes.testimonialStyle === '2' || attributes.testimonialStyle === '5') && TestimonialRattingMarkup(item.ratting)}
					</div>}
					{attributes.testimonialStyle !== '5' && <Fragment>
						{attributes.showThumbnail && <div className='htmega-testimonial-thumbnail'>
							<img src={ image.url } alt={ item.title } width={image.width} height={image.height} />
						</div>}
						{attributes.showRatting && (attributes.testimonialStyle === '1' || attributes.testimonialStyle === '2' || attributes.testimonialStyle === '5') && TestimonialRattingMarkup(item.ratting)}	
					</Fragment>}
					<div className='htmega-testimonial-content'>
						{attributes.showContent && <p className='htmega-testimonial-text'>
							{item.content}
							{attributes.showIcon && attributes.testimonialStyle === '1' && <span className='htmega-testimonial-quote-icon'>
								{quoteIcon}
							</span>}
						</p>}
						{attributes.showRatting && (attributes.testimonialStyle === '3' || attributes.testimonialStyle === '4') && TestimonialRattingMarkup(item.ratting)}
						{attributes.showName && <TestimonialName as={attributes.titleTag} className='htmega-testimonial-name'>
							{item.name}
						</TestimonialName>}
						{attributes.showDesignation && <span className={`htmega-testimonial-designation${attributes.showDesignationBorder ? ' htmega-testimonial-designation-shape' : ''}`}>
							{item.designation}
						</span>}
						{attributes.showIcon && attributes.testimonialStyle !== '1' && <span className='htmega-testimonial-quote-icon'>
							{quoteIcon}
						</span>}
					</div>
				</div>
			</Testimonial>
		);
	} );

	const allCss = cssCreator(attributes, props.name, attributes.blockUniqId, true);
	return (
		<Fragment>
			{ isSelected && ( <Inspector attributes={attributes} setAttributes={setAttributes} /> ) }
			{ attributes.slider === true ? 
				<Slick {...sliderSettings} className={ rowClasses + ' htmega-slick-slider' }>{ TestimonialItems }</Slick> : 
				<Testimonials className={ rowClasses }>{TestimonialItems}</Testimonials>
			}
			<style>
				{allCss}
			</style>
		</Fragment>
	);
}
export default Edit;