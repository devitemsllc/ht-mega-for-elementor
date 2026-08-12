/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';
import { Fragment, useState } from '@wordpress/element';
import {  
	TextControl, 
	SelectControl,
	Button,
	ToggleControl,
	RangeControl,
	TextareaControl
} from '@wordpress/components';

/**
 * Internal dependencies
 */
import blockJson from './block.json'; 
import {
	InspectorTabsControl,
	InspectorGeneralControls,
	InspectorStyleControls,
	PanelBodySettings,
	DimensionsControl,
	ColumnControl,
	MediaUploadControl,
	TabsControl,
	TabsContent,
	PopoverControl,
	RepeaterControl,
	BorderControl,
	ColorControl,
	ShadowControl,
	FieldHeading
} from "../../components";

import {HTML_TAGS} from '../../constants'

/**
 * Inspector controls
 */
const Inspector = ({ attributes, setAttributes }) => {
	const [ activeClass, setActiveClass ] = useState( false );

	const defaults = blockJson.attributes;

	/* Add InfoBox*/
	const handleAddInfoBox = () => {
		const testimonials = [ ...attributes.testimonials ];
		testimonials.push( {
			image: {
				id: "",
				url: "",
				width: "",
				height: ""
			},
			name: "Carolina Monntoya",
			designation: "Managing Director",
			content: "Lorem ipsum dolor sit amet consectetur adipisicing elit sed do eiusmod tempor incididunt ut labore et dolore Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
			ratting: 4.5
		} );
		setAttributes( { testimonials } );
		setActiveClass( ( attributes.testimonials.length ) );
	};

	/* Remove InfoBox */
	const handleRemoveInfoBox = ( index ) => {
		const testimonials = [ ...attributes.testimonials ];
		testimonials.splice( index, 1 );
		setAttributes( { testimonials } );
	};

	/* InfoBox data update */
	const handleDataChange = ( newValue, key, index ) => {
		const updatedTestimonials = attributes.testimonials.map((item, i) =>
			i === index ? {
				...item,
				[key]:
					key === 'image'
					? { ...item.image, ...newValue }
					: newValue,
			}
			: item
		);
		setAttributes( { testimonials: updatedTestimonials } );
	}

	/* Repeater Item hideShow manager */
	const handleHideShow = ( event, index ) => {
		if( index === activeClass ){
			setActiveClass( false );
		}else{
			setActiveClass( index );
		}
	};

	const Testimonials = attributes?.testimonials?.map( ( item, index ) => {
		return <RepeaterControl key={ index } index={index} isActive={activeClass === index} title={item?.name} handleActive={handleHideShow} handleRemove={handleRemoveInfoBox}>
			<MediaUploadControl 
				title={__('Image', 'htmega-addons')}
				ImageData = { item.image }
				onChange={ ( value ) => handleDataChange( value, 'image', index ) }
			/>
			<TextControl
				label={ __( 'Name', 'htmega-addons' ) }
				className="htmega__marker-title"
				placeholder={ __('Name', 'htmega-addons') }
				value={ item.name }
				onChange={ ( value ) => handleDataChange( value, 'name', index ) }
			/>
			<TextControl
				label={ __( 'Designation', 'htmega-addons' ) }
				className="htmega__marker-title"
				placeholder={ __('Designation', 'htmega-addons') }
				value={ item.designation }
				onChange={ ( value ) => handleDataChange( value, 'designation', index ) }
			/>
			<TextareaControl
				label={ __( 'Content', 'htmega-addons' ) }
				className="htmega__marker-desc"
				placeholder={ __('Content', 'htmega-addons') }
				value={ item.content }
				onChange={ ( value ) => handleDataChange( value, 'content', index ) }
			/>
			<RangeControl
				label={ __( 'Ratting', 'htmega-addons' ) }
				value={ item.ratting }
				onChange={ ( value ) => handleDataChange( value, 'ratting', index ) }
				min={ 1 }
				step={ 0.5 }
				max={ 5 }
			/>
		</RepeaterControl>
	})

	return (
		<Fragment>
			<InspectorTabsControl tabs={['general','styles']} />

			<InspectorGeneralControls>

				<PanelBodySettings title={ __( "Testimonial Items", 'htmega-addons' ) } initialOpen={ true }>
					{Testimonials}
					<Button
						variant="secondary"
						icon="plus-alt2"
						onClick={ handleAddInfoBox }
					>
						{ __( 'Add New Item', 'htmega-addons' ) }
					</Button>
				</PanelBodySettings>

				<PanelBodySettings title={ __( "Settings", 'htmega-addons' ) }>
					<SelectControl
						label={__('Style', 'htmega-addons')}
						value={attributes.testimonialStyle}
						options={[
							{label: __("Style One",'htmega-addons'), value: 1},
							{label: __("Style Two",'htmega-addons'), value: 2},
							{label: __("Style Three",'htmega-addons'), value: 3},
							{label: __("Style Four",'htmega-addons'), value: 4},
							{label: __("Style Five",'htmega-addons'), value: 5},
						]}
						onChange={(value) => {
							if(value !== '5') {
								setAttributes({ testimonialStyle: value, showRatting: false })
							} else {
								setAttributes({ testimonialStyle: value, showRatting: true })
							}
						}}
					/>
					<SelectControl
						label={__('Name Tag', 'htmega-addons')}
						value={attributes.titleTag}
						options={HTML_TAGS}
						onChange={(tag) => setAttributes({ titleTag: tag})}
					/>
					<ToggleControl
						label={ __('Slider', 'htmega-addons') }
						checked={ attributes.slider }
						onChange={ () => setAttributes({slider: !attributes.slider}) }
					/>
					{attributes.slider !== true && 
						<ColumnControl 
							label={'Column'} 
							attribute={'columns'}
							responsive={true}
							min={ 1 }
							max={ 10 }
						/>
					}
					<RangeControl
						label={ __( 'Gutter Spacing', 'htmega-addons' ) }
						value={ attributes.testimonialGutter }
						onChange={ ( newValue ) => setAttributes( { testimonialGutter : newValue } ) }
						min={ 0 }
						step={ 1 }
						max={ 200 }
					/>
					<ToggleControl
						label={ __('Show Thumbnail', 'htmega-addons') }
						checked={ attributes.showThumbnail }
						onChange={ () => setAttributes({showThumbnail: !attributes.showThumbnail}) }
					/>
					<ToggleControl
						label={ __('Show Name', 'htmega-addons') }
						checked={ attributes.showName }
						onChange={ () => setAttributes({showName: !attributes.showName}) }
					/>
					<ToggleControl
						label={ __('Show Designation', 'htmega-addons') }
						checked={ attributes.showDesignation }
						onChange={ () => setAttributes({showDesignation: !attributes.showDesignation}) }
					/>
					<ToggleControl
						label={ __('Show Content', 'htmega-addons') }
						checked={ attributes.showContent }
						onChange={ () => setAttributes({showContent: !attributes.showContent}) }
					/>
					<ToggleControl
						label={ __('Show Ratting', 'htmega-addons') }
						checked={ attributes.showRatting }
						onChange={ () => setAttributes({showRatting: !attributes.showRatting}) }
					/>
					<ToggleControl
						label={ __('Show Quote Icon', 'htmega-addons') }
						checked={ attributes.showIcon }
						onChange={ () => setAttributes({showIcon: !attributes.showIcon}) }
					/>

				</PanelBodySettings>
				{ attributes.slider === true && 
					<PanelBodySettings title={ __( "Slider Option", 'htmega-addons' ) }>

						<ToggleControl
							label={ __('Arrow', 'htmega-addons') }
							checked={ attributes.arrows }
							onChange={ () => setAttributes( { arrows: ! attributes.arrows } ) }
						/>
						<ToggleControl
							label={ __('Dots', 'htmega-addons') }
							checked={ attributes.dots }
							onChange={ () => setAttributes( { dots: ! attributes.dots } ) }
						/>
						<ToggleControl
							label={ __('Pause on Hover?', 'htmega-addons') }
							checked={ attributes.pauseOnHover }
							onChange={ () => setAttributes( { pauseOnHover: ! attributes.pauseOnHover } ) }
						/>
						<ToggleControl
							label={ __('Auto play', 'htmega-addons') }
							checked={ attributes.autoplay }
							onChange={ () => setAttributes( { autoplay: ! attributes.autoplay } ) }
						/>
						{attributes.autoplay === true && <Fragment>
							<RangeControl
								label={ __( 'Autoplay speed', 'htmega-addons' ) }
								value={ attributes.autoplaySpeed }
								onChange={ ( value ) => setAttributes( { autoplaySpeed: value } ) }
								min={ 1 }
								step={ 1 }
								max={ 100000 }
							/>
							<RangeControl
								label={ __( 'Autoplay animation speed', 'htmega-addons' ) }
								value={ attributes.animationSpeed }
								onChange={ ( value ) => setAttributes( { animationSpeed: value } ) }
								min={ 1 }
								step={ 1 }
								max={ 100000 }
							/>
						</Fragment>}
						
						<PopoverControl icon='admin-generic' iconSize={16} label={ __("Slider Items", 'htmega-addons') } alt={ __("Slider Items", 'htmega-addons') }>
							<FieldHeading label={ __('Desktop Screen','htmega-addons') } />
							<RangeControl
								label={ __( 'Items', 'htmega-addons' ) }
								value={ attributes.sliderItems }
								onChange={ ( value ) => setAttributes( { sliderItems: value } ) }
								min={ 1 }
								step={ 1 }
								max={ 8 }
							/>
							<RangeControl
								label={ __( 'Item to scroll', 'htmega-addons' ) }
								value={ attributes.scrollColumns }
								onChange={ ( value ) => setAttributes( { scrollColumns: value } ) }
								min={ 1 }
								step={ 1 }
								max={ 8 }
							/>
							
							<FieldHeading label={ __('Tablet Screen','htmega-addons') } />
							<RangeControl
								label={ __( 'Items', 'htmega-addons' ) }
								value={ attributes.tabletDisplayColumns }
								onChange={ ( value ) => setAttributes( { tabletDisplayColumns: value } ) }
								min={ 1 }
								step={ 1 }
								max={ 8 }
							/>
							<RangeControl
								label={ __( 'Item to scroll', 'htmega-addons' ) }
								value={ attributes.tabletScrollColumns }
								onChange={ ( value ) => setAttributes( { tabletScrollColumns: value } ) }
								min={ 1 }
								step={ 1 }
								max={ 8 }
							/>
							<RangeControl
								label={ __( 'Screen Resolution', 'htmega-addons' ) }
								value={ attributes.tabletWidth }
								onChange={ ( value ) => setAttributes( { tabletWidth: value } ) }
								min={ 750 }
								step={ 1 }
								max={ 1000 }
							/>

							<FieldHeading label={ __('Mobile Phone Screen','htmega-addons') } />
							<RangeControl
								label={ __( 'Items', 'htmega-addons' ) }
								value={ attributes.mobileDisplayColumns }
								onChange={ ( value ) => setAttributes( { mobileDisplayColumns: value } ) }
								min={ 1 }
								step={ 1 }
								max={ 8 }
							/>
							<RangeControl
								label={ __( 'Item to scroll', 'htmega-addons' ) }
								value={ attributes.mobileScrollColumns }
								onChange={ ( value ) => setAttributes( { mobileScrollColumns: value } ) }
								min={ 1 }
								step={ 1 }
								max={ 8 }
							/>
							<RangeControl
								label={ __( 'Screen Resolution', 'htmega-addons' ) }
								value={ attributes.mobileWidth }
								onChange={ ( value ) => setAttributes( { mobileWidth: value } ) }
								min={ 380 }
								step={ 1 }
								max={ 740 }
							/>
						</PopoverControl>

					</PanelBodySettings>
				}

			</InspectorGeneralControls>

			<InspectorStyleControls>

				<PanelBodySettings title={ __( "Testimonial", 'htmega-addons' ) } initialOpen={true}>
					<SelectControl
						label={__('Alignment', 'htmega-addons')}
						value={attributes.alignment}
						options={[
							{label: __("Default",'htmega-addons')},
							{label: __("left",'htmega-addons'), value: "left"},
							{label: __("Center",'htmega-addons'), value: "center"},
							{label: __("Right",'htmega-addons'), value: "right"},
						]}
						onChange={(value) => {
							setAttributes({ alignment: value })
							if(value === 'left') {
								setAttributes({ rattingAlignment: 'flex-start' })
								setAttributes({ designationAlignment: 'flex-start' })
							} else if(value === 'right') {
								setAttributes({ rattingAlignment: 'flex-end' })
								setAttributes({ designationAlignment: 'flex-end' })
							} else {
								setAttributes({ rattingAlignment: value })
								setAttributes({ designationAlignment: value })
							}
						}}
					/>
					<DimensionsControl 
						responsive={true}
						label={ __('Padding', 'htmega-addons') }
						dimensions={ attributes.padding }
						attributesKey={ 'padding' }
						setAttributes={ setAttributes }
					/>
					<DimensionsControl 
						responsive={true}
						label={ __('Margin', 'htmega-addons') }
						dimensions={ attributes.margin }
						attributesKey={ 'margin' }
						setAttributes={ setAttributes }
					/>
					<DimensionsControl 
						responsive={true}
						label={ __('Border Radius', 'htmega-addons') }
						dimensions={ attributes.borderRadius }
						attributesKey={ 'borderRadius' }
						setAttributes={ setAttributes }
					/>
					<TabsControl name="testimonial" tabs={[ 'normal', 'hover' ]}>
						<TabsContent name='normal'>
							<ColorControl
								label={__("Background", 'htmega-addons')}
								color={attributes.bgColor}
								gradient={attributes.bgGradient || true}
								onChangeColor={(color) => setAttributes({
									bgColor: color,
									bgGradient: 'none'
								})}
								onChangeGradient={(gradient) => setAttributes({
									bgColor: 'transparent',
									bgGradient: gradient
								})}
								reset={
									defaults.bgColor.default !== attributes.bgColor
									|| defaults.bgGradient.default !== attributes.bgGradient
								}
								onReset={() => setAttributes({
									bgColor: defaults.bgColor.default,
									bgGradient: defaults.bgGradient.default
								})}
							/>
							<BorderControl
								values={{"borderType": attributes.borderType, "borderWidth": attributes.borderWidth, "borderColor": attributes.borderColor}}
								attributeKeys={{"borderType": "borderType", "borderWidth": "borderWidth", "borderColor": "borderColor"}}
								setAttributes={setAttributes}
							/>
							<ShadowControl
								value={attributes.shadow}
								attributesKey="shadow"
								setAttributes={setAttributes}
								reset={defaults.shadow.default.color !== attributes.shadow.color}
								onReset={() => setAttributes({shadow: defaults.shadow.default})}
							/>
						</TabsContent>
						<TabsContent name='hover'>
							<ColorControl
								label={__("Background", 'htmega-addons')}
								color={attributes.bgColorHover}
								gradient={attributes.bgGradientHover || true}
								onChangeColor={(color) => setAttributes({
									bgColorHover: color,
									bgGradientHover: 'none'
								})}
								onChangeGradient={(gradient) => setAttributes({
									bgColorHover: 'transparent',
									bgGradientHover: gradient
								})}
								reset={
									defaults.bgColorHover.default !== attributes.bgColorHover
									|| defaults.bgGradientHover.default !== attributes.bgGradientHover
								}
								onReset={() => setAttributes({
									bgColorHover: defaults.bgColorHover.default,
									bgGradientHover: defaults.bgGradientHover.default
								})}
							/>
							<BorderControl
								values={{"borderType": attributes.borderTypeHover, "borderWidth": attributes.borderWidthHover, "borderColor": attributes.borderColorHover}}
								attributeKeys={{"borderType": "borderTypeHover", "borderWidth": "borderWidthHover", "borderColor": "borderColorHover"}}
								setAttributes={setAttributes}
							/>
							<ShadowControl
								value={attributes.shadowHover}
								attributesKey="shadowHover"
								setAttributes={setAttributes}
								reset={defaults.shadowHover.default.color !== attributes.shadowHover.color}
								onReset={() => setAttributes({shadowHover: defaults.shadowHover.default})}
							/>
						</TabsContent>
					</TabsControl>
				</PanelBodySettings>

				{attributes.showThumbnail && <PanelBodySettings title={ __( "Thumbnail", 'htmega-addons' ) }>
					<RangeControl
						label={ __( 'Width', 'htmega-addons' ) }
						value={ attributes.thumbWidth }
						onChange={ ( newValue ) => setAttributes( { thumbWidth : newValue } ) }
						min={ 1 }
						step={ 1 }
						max={ 500 }
					/>
					<RangeControl
						label={ __( 'Height', 'htmega-addons' ) }
						value={ attributes.thumbHeight }
						onChange={ ( newValue ) => setAttributes( { thumbHeight : newValue } ) }
						min={ 1 }
						step={ 1 }
						max={ 500 }
					/>
					<DimensionsControl 
						responsive={true}
						label={ __('Padding', 'htmega-addons') }
						dimensions={ attributes.thumbPadding }
						attributesKey={ 'thumbPadding' }
						setAttributes={ setAttributes }
					/>
					<DimensionsControl 
						responsive={true}
						label={ __('Margin', 'htmega-addons') }
						dimensions={ attributes.thumbMargin }
						attributesKey={ 'thumbMargin' }
						setAttributes={ setAttributes }
					/>
					<DimensionsControl 
						responsive={true}
						label={ __('Border Radius', 'htmega-addons') }
						dimensions={ attributes.thumbBorderRadius }
						attributesKey={ 'thumbBorderRadius' }
						setAttributes={ setAttributes }
					/>
					<TabsControl name="thumbnail" tabs={[ 'normal', 'hover' ]}>
						<TabsContent name='normal'>
							<ColorControl
								label={__("Background", 'htmega-addons')}
								color={attributes.thumbBgColor}
								onChangeColor={(color) => setAttributes({
									thumbBgColor: color
								})}
								reset={
									defaults.thumbBgColor.default !== attributes.thumbBgColor
								}
								onReset={() => setAttributes({
									thumbBgColor: defaults.thumbBgColor.default,
								})}
							/>
							<BorderControl
								values={{"borderType": attributes.thumbBorderType, "borderWidth": attributes.thumbBorderWidth, "borderColor": attributes.thumbBorderColor}}
								attributeKeys={{"borderType": "thumbBorderType", "borderWidth": "thumbBorderWidth", "borderColor": "thumbBorderColor"}}
								setAttributes={setAttributes}
							/>
							<ShadowControl
								value={attributes.thumbShadow}
								attributesKey="thumbShadow"
								setAttributes={setAttributes}
								reset={defaults.thumbShadow.default.color !== attributes.thumbShadow.color}
								onReset={() => setAttributes({thumbShadow: defaults.thumbShadow.default})}
							/>
						</TabsContent>
						<TabsContent name='hover'>
							<ColorControl
								label={__("Background", 'htmega-addons')}
								color={attributes.thumbBgColorHover}
								onChangeColor={(color) => setAttributes({
									thumbBgColorHover: color
								})}
								reset={
									defaults.thumbBgColorHover.default !== attributes.thumbBgColorHover
								}
								onReset={() => setAttributes({
									thumbBgColorHover: defaults.thumbBgColorHover.default,
								})}
							/>
							<BorderControl
								values={{"borderType": attributes.thumbBorderTypeHover, "borderWidth": attributes.thumbBorderWidthHover, "borderColor": attributes.thumbBorderColorHover}}
								attributeKeys={{"borderType": "thumbBorderTypeHover", "borderWidth": "thumbBorderWidthHover", "borderColor": "thumbBorderColorHover"}}
								setAttributes={setAttributes}
							/>
							<ShadowControl
								value={attributes.thumbShadowHover}
								attributesKey="thumbShadowHover"
								setAttributes={setAttributes}
								reset={defaults.thumbShadowHover.default.color !== attributes.thumbShadowHover.color}
								onReset={() => setAttributes({thumbShadowHover: defaults.thumbShadowHover.default})}
							/>
						</TabsContent>
					</TabsControl>
				</PanelBodySettings>}

				{attributes.showRatting && <PanelBodySettings title={ __( "Ratting", 'htmega-addons' ) }>
					<RangeControl
						label={ __( 'Font Size (px)', 'htmega-addons' ) }
						value={ attributes.rattingFontSize }
						onChange={ ( size ) => setAttributes( { rattingFontSize: size } ) }
						min={ 1 }
						step={ 1 }
						max={ 100 }
					/>
					<RangeControl
						label={ __( 'Gap (px)', 'htmega-addons' ) }
						value={ attributes.rattingGap }
						onChange={ ( size ) => setAttributes( { rattingGap: size } ) }
						min={ 1 }
						step={ 1 }
						max={ 100 }
					/>
					<DimensionsControl 
						responsive={true}
						label={ __('Padding', 'htmega-addons') }
						dimensions={ attributes.rattingPadding }
						attributesKey={ 'rattingPadding' }
						setAttributes={ setAttributes }
					/>
					<DimensionsControl 
						responsive={true}
						label={ __('Margin', 'htmega-addons') }
						dimensions={ attributes.rattingMargin }
						attributesKey={ 'rattingMargin' }
						setAttributes={ setAttributes }
					/>
					<TabsControl name="ratting" tabs={[ 'normal', 'hover' ]}>
						<TabsContent name='normal'>
							<ColorControl
								label={__("Color", 'htmega-addons')}
								color={attributes.rattingColor}
								onChangeColor={(color) => setAttributes({
									rattingColor: color
								})}
								reset={
									defaults.rattingColor.default !== attributes.rattingColor
								}
								onReset={() => setAttributes({
									rattingColor: defaults.rattingColor.default
								})}
							/>
						</TabsContent>
						<TabsContent name='hover'>
							<ColorControl
								label={__("Color", 'htmega-addons')}
								color={attributes.rattingColorHover}
								onChangeColor={(color) => setAttributes({
									rattingColorHover: color
								})}
								reset={
									defaults.rattingColorHover.default !== attributes.rattingColorHover
								}
								onReset={() => setAttributes({
									rattingColorHover: defaults.rattingColorHover.default
								})}
							/>
						</TabsContent>
					</TabsControl>
				</PanelBodySettings>}

				{attributes.showName && <PanelBodySettings title={ __( "Name", 'htmega-addons' ) }>
					<PopoverControl label={__('Typography', 'htmega-addons')} icon='edit' iconSize={18}>
						<RangeControl
							label={ __( 'Font Size (px)', 'htmega-addons' ) }
							value={ attributes.nameFontSize }
							onChange={ ( size ) => setAttributes( { nameFontSize: size } ) }
							min={ 1 }
							step={ 1 }
							max={ 100 }
						/>
						<SelectControl
							label={__('Font Weight', 'htmega-addons')}
							value={attributes.nameFontWeight}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("100",'htmega-addons'), value: 100},
								{label: __("200",'htmega-addons'), value: 200},
								{label: __("300",'htmega-addons'), value: 300},
								{label: __("400",'htmega-addons'), value: 400},
								{label: __("500",'htmega-addons'), value: 500},
								{label: __("600",'htmega-addons'), value: 600},
								{label: __("700",'htmega-addons'), value: 700},
								{label: __("800",'htmega-addons'), value: 800},
								{label: __("900",'htmega-addons'), value: 900},
							]}
							onChange={(value) => setAttributes({ nameFontWeight: value })}
						/>
						<SelectControl
							label={__('Style', 'htmega-addons')}
							value={attributes.nameFontStyle}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Normal",'htmega-addons'), value: "normal"},
								{label: __("Italic",'htmega-addons'), value: "italic"},
							]}
							onChange={(style) => setAttributes({ nameFontStyle: style })}
						/>
						<SelectControl
							label={__('Transform', 'htmega-addons')}
							value={attributes.nameFontTransform}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Capitalize",'htmega-addons'), value: "capitalize"},
								{label: __("Uppercase",'htmega-addons'), value: "uppercase"},
								{label: __("Lowercase",'htmega-addons'), value: "lowercase"},
							]}
							onChange={(transform) => setAttributes({ nameFontTransform: transform })}
						/>
						<SelectControl
							label={__('Decoration', 'htmega-addons')}
							value={attributes.nameFontDecoration}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Underline",'htmega-addons'), value: "underline"},
								{label: __("Overline",'htmega-addons'), value: "overline"},
								{label: __("Line through",'htmega-addons'), value: "line-through"},
							]}
							onChange={(transform) => setAttributes({ nameFontDecoration: transform })}
						/>
						<RangeControl
							label={ __( 'Line Height (px)', 'htmega-addons' ) }
							value={ attributes.nameFontLineHeight }
							onChange={ ( height ) => setAttributes( { nameFontLineHeight: height } ) }
							min={ 1 }
							step={ 1 }
							max={ 100 }
						/>
						<RangeControl
							label={ __( 'Letter Spacing (px)', 'htmega-addons' ) }
							value={ attributes.nameFontLetterSpacing }
							onChange={ ( space ) => setAttributes( { nameFontLetterSpacing: space } ) }
							min={ 0 }
							step={ 0.1 }
							max={ 100 }
						/>
					</PopoverControl>
					<DimensionsControl 
						responsive={true}
						label={ __('Padding', 'htmega-addons') }
						dimensions={ attributes.namePadding }
						attributesKey={ 'namePadding' }
						setAttributes={ setAttributes }
					/>
					<DimensionsControl 
						responsive={true}
						label={ __('Margin', 'htmega-addons') }
						dimensions={ attributes.nameMargin }
						attributesKey={ 'nameMargin' }
						setAttributes={ setAttributes }
					/>
					<TabsControl name="name" tabs={[ 'normal', 'hover' ]}>
						<TabsContent name='normal'>
							<ColorControl
								label={__("Color", 'htmega-addons')}
								color={attributes.nameColor}
								onChangeColor={(color) => setAttributes({
									nameColor: color
								})}
								reset={
									defaults.nameColor.default !== attributes.nameColor
								}
								onReset={() => setAttributes({
									nameColor: defaults.nameColor.default
								})}
							/>
						</TabsContent>
						<TabsContent name='hover'>
							<ColorControl
								label={__("Color", 'htmega-addons')}
								color={attributes.nameColorHover}
								onChangeColor={(color) => setAttributes({
									nameColorHover: color
								})}
								reset={
									defaults.nameColorHover.default !== attributes.nameColorHover
								}
								onReset={() => setAttributes({
									nameColorHover: defaults.nameColorHover.default
								})}
							/>
						</TabsContent>
					</TabsControl>
				</PanelBodySettings>}

				{attributes.showDesignation && <PanelBodySettings title={ __( "Designation", 'htmega-addons' ) }>
					<PopoverControl label={__('Typography', 'htmega-addons')} icon='edit' iconSize={18}>
						<RangeControl
							label={ __( 'Font Size (px)', 'htmega-addons' ) }
							value={ attributes.designationFontSize }
							onChange={ ( size ) => setAttributes( { designationFontSize: size } ) }
							min={ 1 }
							step={ 1 }
							max={ 100 }
						/>
						<SelectControl
							label={__('Font Weight', 'htmega-addons')}
							value={attributes.designationFontWeight}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("100",'htmega-addons'), value: 100},
								{label: __("200",'htmega-addons'), value: 200},
								{label: __("300",'htmega-addons'), value: 300},
								{label: __("400",'htmega-addons'), value: 400},
								{label: __("500",'htmega-addons'), value: 500},
								{label: __("600",'htmega-addons'), value: 600},
								{label: __("700",'htmega-addons'), value: 700},
								{label: __("800",'htmega-addons'), value: 800},
								{label: __("900",'htmega-addons'), value: 900},
							]}
							onChange={(value) => setAttributes({ designationFontWeight: value })}
						/>
						<SelectControl
							label={__('Style', 'htmega-addons')}
							value={attributes.designationFontStyle}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Normal",'htmega-addons'), value: "normal"},
								{label: __("Italic",'htmega-addons'), value: "italic"},
							]}
							onChange={(style) => setAttributes({ designationFontStyle: style })}
						/>
						<SelectControl
							label={__('Transform', 'htmega-addons')}
							value={attributes.designationFontTransform}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Capitalize",'htmega-addons'), value: "capitalize"},
								{label: __("Uppercase",'htmega-addons'), value: "uppercase"},
								{label: __("Lowercase",'htmega-addons'), value: "lowercase"},
							]}
							onChange={(transform) => setAttributes({ designationFontTransform: transform })}
						/>
						<SelectControl
							label={__('Decoration', 'htmega-addons')}
							value={attributes.designationFontDecoration}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Underline",'htmega-addons'), value: "underline"},
								{label: __("Overline",'htmega-addons'), value: "overline"},
								{label: __("Line through",'htmega-addons'), value: "line-through"},
							]}
							onChange={(transform) => setAttributes({ designationFontDecoration: transform })}
						/>
						<RangeControl
							label={ __( 'Line Height (px)', 'htmega-addons' ) }
							value={ attributes.designationFontLineHeight }
							onChange={ ( height ) => setAttributes( { designationFontLineHeight: height } ) }
							min={ 1 }
							step={ 1 }
							max={ 100 }
						/>
						<RangeControl
							label={ __( 'Letter Spacing (px)', 'htmega-addons' ) }
							value={ attributes.designationFontLetterSpacing }
							onChange={ ( space ) => setAttributes( { designationFontLetterSpacing: space } ) }
							min={ 0 }
							step={ 0.1 }
							max={ 100 }
						/>
					</PopoverControl>
					<DimensionsControl 
						responsive={true}
						label={ __('Padding', 'htmega-addons') }
						dimensions={ attributes.designationPadding }
						attributesKey={ 'designationPadding' }
						setAttributes={ setAttributes }
					/>
					<DimensionsControl 
						responsive={true}
						label={ __('Margin', 'htmega-addons') }
						dimensions={ attributes.designationMargin }
						attributesKey={ 'designationMargin' }
						setAttributes={ setAttributes }
					/>
					<ToggleControl
						label={ __('Show Designation Left Border', 'htmega-addons') }
						checked={ attributes.showDesignationBorder }
						onChange={ () => setAttributes({showDesignationBorder: !attributes.showDesignationBorder}) }
					/>
					<TabsControl name="designation" tabs={[ 'normal', 'hover' ]}>
						<TabsContent name='normal'>
							<ColorControl
								label={__("Color", 'htmega-addons')}
								color={attributes.designationColor}
								onChangeColor={(color) => setAttributes({
									designationColor: color
								})}
								reset={
									defaults.designationColor.default !== attributes.designationColor
								}
								onReset={() => setAttributes({
									designationColor: defaults.designationColor.default
								})}
							/>
						</TabsContent>
						<TabsContent name='hover'>
							<ColorControl
								label={__("Color", 'htmega-addons')}
								color={attributes.designationColorHover}
								onChangeColor={(color) => setAttributes({
									designationColorHover: color
								})}
								reset={
									defaults.designationColorHover.default !== attributes.designationColorHover
								}
								onReset={() => setAttributes({
									designationColorHover: defaults.designationColorHover.default
								})}
							/>
						</TabsContent>
					</TabsControl>
				</PanelBodySettings>}

				{attributes.showDesignationBorder && <PanelBodySettings title={ __( "Designation Border", 'htmega-addons' ) }>
					<RangeControl
						label={ __( 'Width', 'htmega-addons' ) }
						value={ attributes.designationBorderWidth }
						onChange={ ( newValue ) => setAttributes( { designationBorderWidth : newValue } ) }
						min={ 1 }
						step={ 1 }
						max={ 100 }
					/>
					<RangeControl
						label={ __( 'Height', 'htmega-addons' ) }
						value={ attributes.designationBorderHeight }
						onChange={ ( newValue ) => setAttributes( { designationBorderHeight : newValue } ) }
						min={ 1 }
						step={ 1 }
						max={ 100 }
					/>
					<TabsControl name="designation" tabs={[ 'normal', 'hover' ]}>
						<TabsContent name='normal'>
							<ColorControl
								label={__("Background Color", 'htmega-addons')}
								color={attributes.designationBorderColor}
								onChangeColor={(color) => setAttributes({
									designationBorderColor: color
								})}
								reset={
									defaults.designationBorderColor.default !== attributes.designationBorderColor
								}
								onReset={() => setAttributes({
									designationBorderColor: defaults.designationBorderColor.default
								})}
							/>
						</TabsContent>
						<TabsContent name='hover'>
							<ColorControl
								label={__("Background Color", 'htmega-addons')}
								color={attributes.designationBorderColorHover}
								onChangeColor={(color) => setAttributes({
									designationBorderColorHover: color
								})}
								reset={
									defaults.designationBorderColorHover.default !== attributes.designationBorderColorHover
								}
								onReset={() => setAttributes({
									designationBorderColorHover: defaults.designationBorderColorHover.default
								})}
							/>
						</TabsContent>
					</TabsControl>
				</PanelBodySettings>}

				{attributes.showContent && <PanelBodySettings title={ __( "Client Say", 'htmega-addons' ) }>
					<PopoverControl label={__('Typography', 'htmega-addons')} icon='edit' iconSize={18}>
						<RangeControl
							label={ __( 'Font Size (px)', 'htmega-addons' ) }
							value={ attributes.contentFontSize }
							onChange={ ( size ) => setAttributes( { contentFontSize: size } ) }
							min={ 1 }
							step={ 1 }
							max={ 100 }
						/>
						<SelectControl
							label={__('Font Weight', 'htmega-addons')}
							value={attributes.contentFontWeight}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("100",'htmega-addons'), value: 100},
								{label: __("200",'htmega-addons'), value: 200},
								{label: __("300",'htmega-addons'), value: 300},
								{label: __("400",'htmega-addons'), value: 400},
								{label: __("500",'htmega-addons'), value: 500},
								{label: __("600",'htmega-addons'), value: 600},
								{label: __("700",'htmega-addons'), value: 700},
								{label: __("800",'htmega-addons'), value: 800},
								{label: __("900",'htmega-addons'), value: 900},
							]}
							onChange={(value) => setAttributes({ contentFontWeight: value })}
						/>
						<SelectControl
							label={__('Style', 'htmega-addons')}
							value={attributes.contentFontStyle}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Normal",'htmega-addons'), value: "normal"},
								{label: __("Italic",'htmega-addons'), value: "italic"},
							]}
							onChange={(style) => setAttributes({ contentFontStyle: style })}
						/>
						<SelectControl
							label={__('Transform', 'htmega-addons')}
							value={attributes.contentFontTransform}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Capitalize",'htmega-addons'), value: "capitalize"},
								{label: __("Uppercase",'htmega-addons'), value: "uppercase"},
								{label: __("Lowercase",'htmega-addons'), value: "lowercase"},
							]}
							onChange={(transform) => setAttributes({ contentFontTransform: transform })}
						/>
						<SelectControl
							label={__('Decoration', 'htmega-addons')}
							value={attributes.contentFontDecoration}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Underline",'htmega-addons'), value: "underline"},
								{label: __("Overline",'htmega-addons'), value: "overline"},
								{label: __("Line through",'htmega-addons'), value: "line-through"},
							]}
							onChange={(transform) => setAttributes({ contentFontDecoration: transform })}
						/>
						<RangeControl
							label={ __( 'Line Height (px)', 'htmega-addons' ) }
							value={ attributes.contentFontLineHeight }
							onChange={ ( height ) => setAttributes( { contentFontLineHeight: height } ) }
							min={ 1 }
							step={ 1 }
							max={ 100 }
						/>
						<RangeControl
							label={ __( 'Letter Spacing (px)', 'htmega-addons' ) }
							value={ attributes.contentFontLetterSpacing }
							onChange={ ( space ) => setAttributes( { contentFontLetterSpacing: space } ) }
							min={ 0 }
							step={ 0.1 }
							max={ 100 }
						/>
					</PopoverControl>
					<DimensionsControl 
						responsive={true}
						label={ __('Padding', 'htmega-addons') }
						dimensions={ attributes.contentPadding }
						attributesKey={ 'contentPadding' }
						setAttributes={ setAttributes }
					/>
					<DimensionsControl 
						responsive={true}
						label={ __('Margin', 'htmega-addons') }
						dimensions={ attributes.contentMargin }
						attributesKey={ 'contentMargin' }
						setAttributes={ setAttributes }
					/>
					<TabsControl name="content" tabs={[ 'normal', 'hover' ]}>
						<TabsContent name='normal'>
							<ColorControl
								label={__("Color", 'htmega-addons')}
								color={attributes.contentColor}
								onChangeColor={(color) => setAttributes({
									contentColor: color
								})}
								reset={
									defaults.contentColor.default !== attributes.contentColor
								}
								onReset={() => setAttributes({
									contentColor: defaults.contentColor.default
								})}
							/>
						</TabsContent>
						<TabsContent name='hover'>
							<ColorControl
								label={__("Color", 'htmega-addons')}
								color={attributes.contentColorHover}
								onChangeColor={(color) => setAttributes({
									contentColorHover: color
								})}
								reset={
									defaults.contentColorHover.default !== attributes.contentColorHover
								}
								onReset={() => setAttributes({
									contentColorHover: defaults.contentColorHover.default
								})}
							/>
						</TabsContent>
					</TabsControl>
				</PanelBodySettings>}

				{attributes.showIcon && <PanelBodySettings title={ __( "Quote Icon", 'htmega-addons' ) }>
					<RangeControl
						label={ __( 'Size', 'htmega-addons' ) }
						value={ attributes.iconSize }
						onChange={ ( size ) => setAttributes( { iconSize: size } ) }
						min={ 1 }
						step={ 1 }
						max={ 500 }
					/>
					<TabsControl name="content" tabs={[ 'normal', 'hover' ]}>
						<TabsContent name='normal'>
							<ColorControl
								label={__("Color", 'htmega-addons')}
								color={attributes.iconColor}
								onChangeColor={(color) => setAttributes({
									iconColor: color
								})}
								reset={
									defaults.iconColor.default !== attributes.iconColor
								}
								onReset={() => setAttributes({
									iconColor: defaults.iconColor.default
								})}
							/>
						</TabsContent>
						<TabsContent name='hover'>
							<ColorControl
								label={__("Color", 'htmega-addons')}
								color={attributes.iconColorHover}
								onChangeColor={(color) => setAttributes({
									iconColorHover: color
								})}
								reset={
									defaults.iconColorHover.default !== attributes.iconColorHover
								}
								onReset={() => setAttributes({
									iconColorHover: defaults.iconColorHover.default
								})}
							/>
						</TabsContent>
					</TabsControl>
				</PanelBodySettings>}

				{ attributes.slider === true && 
					<Fragment>
						{attributes.arrows === true && <PanelBodySettings title={ __( "Slider Navigation", 'htmega-addons' ) }>
							<RangeControl
								label={ __( 'Button Width', 'htmega-addons' ) }
								value={ attributes.navigationWidth }
								onChange={ ( width ) => setAttributes( { navigationWidth: width } ) }
								min={ 30 }
								step={ 1 }
								max={ 100 }
							/>
							<RangeControl
								label={ __( 'Button Height', 'htmega-addons' ) }
								value={ attributes.navigationHeight }
								onChange={ ( height ) => setAttributes( { navigationHeight: height } ) }
								min={ 30 }
								step={ 1 }
								max={ 100 }
							/>
							<RangeControl
								label={ __( 'Position Y Axis (%)', 'htmega-addons' ) }
								value={ attributes.navigationYPosition }
								onChange={ ( position ) => setAttributes( { navigationYPosition: position } ) }
								min={ 1 }
								step={ 1 }
								max={ 100 }
							/>
							<RangeControl
								label={ __( 'Position X Axis (px)', 'htmega-addons' ) }
								value={ attributes.navigationXPosition }
								onChange={ ( position ) => setAttributes( { navigationXPosition: position } ) }
								min={ -100 }
								step={ 1 }
								max={ 100 }
							/>
							<TabsControl name="slider-navigation">
								<TabsContent name='normal'>
									<ColorControl
										label={ __('Color', 'htmega-addons') }
										color={attributes.navigationColor}
										onChangeColor={(color) => setAttributes( {navigationColor: color} )}
										reset={defaults.navigationColor.default !== attributes.navigationColor}
										onReset={() => setAttributes( {navigationColor: defaults.navigationColor.default} )}
									/>
									<ColorControl
										label={ __('Background Color', 'htmega-addons') }
										color={attributes.navigationBGColor}
										onChangeColor={(color) => setAttributes( {navigationBGColor: color} )}
										reset={defaults.navigationBGColor.default !== attributes.navigationBGColor}
										onReset={() => setAttributes( {navigationBGColor: defaults.navigationBGColor.default} )}
									/>
									<BorderControl
										values={{"borderType": attributes.navigationBorderType, "borderWidth": attributes.navigationBorderWidth, "borderColor": attributes.navigationBorderColor}}
										attributeKeys={{"borderType": "navigationBorderType", "borderWidth": "navigationBorderWidth", "borderColor": "navigationBorderColor"}}
										setAttributes={setAttributes}
									/>
									<DimensionsControl 
										responsive={true}
										label = { __('Border Radius', 'htmega-addons') }
										dimensions = { attributes.navigationBorderRadius }
										attributesKey = { 'navigationBorderRadius' }
										setAttributes = { setAttributes }
									/>
								</TabsContent>
								<TabsContent name='hover'>
									<ColorControl
										label={ __('Color', 'htmega-addons') }
										color={attributes.navigationHoverColor}
										onChangeColor={(color) => setAttributes( {navigationHoverColor: color} )}
										reset={defaults.navigationHoverColor.default !== attributes.navigationHoverColor}
										onReset={() => setAttributes( {navigationHoverColor: defaults.navigationHoverColor.default} )}
									/>
									<ColorControl
										label={ __('Background Color', 'htmega-addons') }
										color={attributes.navigationHoverBGColor}
										onChangeColor={(color) => setAttributes( {navigationHoverBGColor: color} )}
										reset={defaults.navigationHoverBGColor.default !== attributes.navigationHoverBGColor}
										onReset={() => setAttributes( {navigationHoverBGColor: defaults.navigationHoverBGColor.default} )}
									/>
									<BorderControl
										values={{"borderType": attributes.navigationHoverBorderType, "borderWidth": attributes.navigationHoverBorderWidth, "borderColor": attributes.navigationHoverBorderColor}}
										attributeKeys={{"borderType": "navigationHoverBorderType", "borderWidth": "navigationHoverBorderWidth", "borderColor": "navigationHoverBorderColor"}}
										setAttributes={setAttributes}
									/>
									<DimensionsControl 
										responsive={true}
										label = { __('Border Radius', 'htmega-addons') }
										dimensions = { attributes.navigationHoverBorderRadius }
										attributesKey = { 'navigationHoverBorderRadius' }
										setAttributes = { setAttributes }
									/>
								</TabsContent>
							</TabsControl>
						</PanelBodySettings>}

						{attributes.dots === true && <PanelBodySettings title={ __( "Slider Pagination", 'htmega-addons' ) }>
							<RangeControl
								label={ __( 'Position From Bottom', 'htmega-addons' ) }
								value={ attributes.paginationPosition }
								onChange={ ( position ) => setAttributes( { paginationPosition: position } ) }
								min={ -100 }
								step={ 1 }
								max={ 100 }
							/>
							<RangeControl
								label={ __( 'Gutter', 'htmega-addons' ) }
								value={ attributes.paginationGutter }
								onChange={ ( gutter ) => setAttributes( { paginationGutter: gutter } ) }
								min={ -100 }
								step={ 1 }
								max={ 100 }
							/>

							<SelectControl
								label={ __( 'Vertical alignment', 'htmega-addons' ) }
								value={ attributes.paginationVAlignment }
								options={[
									{ label: __("Default", 'htmega-addons') },
									{ label: __("Top", 'htmega-addons'), value: "flex-start" },
									{ label: __("Middle", 'htmega-addons'), value: "center" },
									{ label: __("Bottom", 'htmega-addons'), value: "flex-end" }
								]}
								onChange={ ( value ) => setAttributes( { paginationVAlignment: value } ) }
							/>
							<TabsControl name="slider-pagination" tabs={['normal','active']}>

								<TabsContent name='normal'>
									<RangeControl
										label={ __( 'Button Width', 'htmega-addons' ) }
										value={ attributes.paginationWidth }
										onChange={ ( width ) => setAttributes( { paginationWidth: width } ) }
										min={ 4 }
										step={ 1 }
										max={ 50 }
									/>
									<RangeControl
										label={ __( 'Button Height', 'htmega-addons' ) }
										value={ attributes.paginationHeight }
										onChange={ ( height ) => setAttributes( { paginationHeight: height } ) }
										min={ 4 }
										step={ 1 }
										max={ 50 }
									/>
									<ColorControl
										label={ __('Background Color', 'htmega-addons') }
										color={attributes.paginationBGColor}
										onChangeColor={(color) => setAttributes( {paginationBGColor: color} )}
										reset={defaults.paginationBGColor.default !== attributes.paginationBGColor}
										onReset={() => setAttributes( {paginationBGColor: defaults.paginationBGColor.default} )}
									/>
									<BorderControl
										values={{"borderType": attributes.paginationBorderType, "borderWidth": attributes.paginationBorderWidth, "borderColor": attributes.paginationBorderColor}}
										attributeKeys={{"borderType": "paginationBorderType", "borderWidth": "paginationBorderWidth", "borderColor": "paginationBorderColor"}}
										setAttributes={setAttributes}
									/>
									<DimensionsControl 
										responsive={true}
										label = { __('Border Radius', 'htmega-addons') }
										dimensions = { attributes.paginationBorderRadius }
										attributesKey = { 'paginationBorderRadius' }
										setAttributes = { setAttributes }
									/>

								</TabsContent>

								<TabsContent name='active'>
									<RangeControl
										label={ __( 'Button Width', 'htmega-addons' ) }
										value={ attributes.paginationActiveWidth }
										onChange={ ( width ) => setAttributes( { paginationActiveWidth: width } ) }
										min={ 4 }
										step={ 1 }
										max={ 50 }
									/>
									<RangeControl
										label={ __( 'Button Height', 'htmega-addons' ) }
										value={ attributes.paginationActiveHeight }
										onChange={ ( height ) => setAttributes( { paginationActiveHeight: height } ) }
										min={ 4 }
										step={ 1 }
										max={ 50 }
									/>
									<ColorControl
										label={ __('Background Color', 'htmega-addons') }
										color={attributes.paginationActiveBGColor}
										onChangeColor={(color) => setAttributes( {paginationActiveBGColor: color} )}
										reset={defaults.paginationActiveBGColor.default !== attributes.paginationActiveBGColor}
										onReset={() => setAttributes( {paginationActiveBGColor: defaults.paginationActiveBGColor.default} )}
									/>
									<BorderControl
										values={{"borderType": attributes.paginationActiveBorderType, "borderWidth": attributes.paginationActiveBorderWidth, "borderColor": attributes.paginationActiveBorderColor}}
										attributeKeys={{"borderType": "paginationActiveBorderType", "borderWidth": "paginationActiveBorderWidth", "borderColor": "paginationActiveBorderColor"}}
										setAttributes={setAttributes}
									/>
									<DimensionsControl 
										responsive={true}
										label = { __('Border Radius', 'htmega-addons') }
										dimensions = { attributes.paginationActiveBorderRadius }
										attributesKey = { 'paginationActiveBorderRadius' }
										setAttributes = { setAttributes }
									/>

								</TabsContent>

							</TabsControl>
						</PanelBodySettings>}
					</Fragment>
				}

			</InspectorStyleControls>

		</Fragment>
	);

}

export default Inspector;
