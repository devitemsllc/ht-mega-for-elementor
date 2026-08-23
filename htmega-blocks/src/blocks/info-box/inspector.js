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
	BaseControl,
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
	ShadowControl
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
		const infoBoxList = [ ...attributes.infoBoxList ];
		infoBoxList.push( {
			title: __('Info Title', 'htmega-addons'),
			desc: __('Create your website effortlessly with HTMEGA Gutenberg Blocks.', 'htmega-addons'),
			image:{
				id:"",
				url:"",
				width: "",
				height: ""
			},
			link: '',
			linkText: "Learn More",
			newTab: false,
			noFollow: false
		} );
		setAttributes( { infoBoxList } );
		setActiveClass( ( attributes.infoBoxList.length ) );
	};

	/* Remove InfoBox */
	const handleRemoveInfoBox = ( index ) => {
		const infoBoxList = [ ...attributes.infoBoxList ];
		infoBoxList.splice( index, 1 );
		setAttributes( { infoBoxList } );
	};

	/* InfoBox data update */
	const handleDataChange = ( newValue, dataKey, index ) => {
		const updatedInfoBoxList = attributes.infoBoxList.map((item, i) =>
			i === index ? {
				...item,
				[dataKey]:
					dataKey === 'image'
					? { ...item.image, ...newValue }
					: newValue,
			}
			: item
		);
		setAttributes( { infoBoxList: updatedInfoBoxList } );
	}

	/* Repeater Item hideShow manager */
	const handleHideShow = ( event, index ) => {
		if( index === activeClass ){
			setActiveClass( false );
		}else{
			setActiveClass( index );
		}
	};

	let infoBoxListFields;
	if ( attributes.infoBoxList.length > 0 ) {
		infoBoxListFields = attributes.infoBoxList.map( ( item, index ) => {
			return <RepeaterControl key={ index } index={index} isActive={activeClass === index} title={item.title} handleActive={handleHideShow} handleRemove={handleRemoveInfoBox}>
				<TextControl
					label={ __( 'Title', 'htmega-addons' ) }
					className="htmega__marker-title"
					placeholder={ __('Title', 'htmega-addons') }
					value={ item.title }
					onChange={ ( newValue ) => handleDataChange( newValue, 'title', index ) }
				/>
				<TextareaControl
					label={ __( 'Content', 'htmega-addons' ) }
					className="htmega__marker-desc"
					placeholder={ __('Description content here.', 'htmega-addons') }
					value={ item.desc }
					onChange={ ( newValue ) => handleDataChange( newValue, 'desc', index ) }
				/>
				<MediaUploadControl 
					title={__('Choose Image', 'htmega-addons')}
					ImageData = { item.image }
					onChange={ ( newValue ) => handleDataChange( newValue, 'image', index ) }
				/>
				<BaseControl className='htmega-link-control'>
					<PopoverControl icon='admin-links' iconSize={16} label={ __('Link', 'htmega-addons') } alt={ __('Link Options', 'htmega-addons') }>
						<ToggleControl
							label={ __('Open in new Tab', 'htmega-addons') }
							checked={ item.newTab }
							onChange={ () => handleDataChange( !item.newTab, 'newTab', index ) }
						/>
						<ToggleControl
							label={ __('Add no follow', 'htmega-addons') }
							checked={ item.noFollow }
							onChange={ () => handleDataChange( !item.noFollow, 'noFollow', index ) }
						/>
					</PopoverControl>
					<TextControl
						value={ item.link }
						placeholder={ __('https://your-site.com', 'htmega-addons') }
						onChange={ ( newValue ) => handleDataChange( newValue, 'link', index ) }
					/>
				</BaseControl>
					<TextControl
						label={ __('Link Label', 'htmega-addons') }
						value={ item.linkText }
						onChange={ ( newValue ) => handleDataChange( newValue, 'linkText', index ) }
					/>
			</RepeaterControl>
		});
	}

	return (
		<Fragment>
			<InspectorTabsControl tabs={['general','styles']} />

			<InspectorGeneralControls>

				<PanelBodySettings title={ __( "Info Box Items", 'htmega-addons' ) } initialOpen={ true }>
					{ infoBoxListFields }
					<Button
						variant="secondary"
						icon="plus-alt2"
						onClick={ handleAddInfoBox }
					>
						{ __( 'Add New', 'htmega-addons' ) }
					</Button>
				</PanelBodySettings>

				<PanelBodySettings title={ __( "Settings", 'htmega-addons' ) }>
					<SelectControl
						label={__('Style', 'htmega-addons')}
						value={attributes.boxStyle}
						options={[
							{label: __("Style One",'htmega-addons'), value: 1},
							{label: __("Style Two",'htmega-addons'), value: 2},
							{label: __("Style Three",'htmega-addons'), value: 3},
							{label: __("Style Four",'htmega-addons'), value: 4},
							{label: __("Style Five",'htmega-addons'), value: 5},
						]}
						onChange={(value) => setAttributes({ boxStyle: value })}
					/>
					<SelectControl
						label={__('Title Tag', 'htmega-addons')}
						value={attributes.titleTag}
						options={HTML_TAGS}
						onChange={(tag) => setAttributes({ titleTag: tag})}
					/>
					<ToggleControl
						label={ __( 'Hide Button', 'htmega-addons' ) }
						checked={ attributes.hideButton }
						onChange={ () => setAttributes( { hideButton: ! attributes.hideButton } ) }
					/>
					<ColumnControl 
						label={'Column'} 
						attribute={'columns'}
						responsive={true}
						max={ 10 }
						min={ 1 }
					/>
					<RangeControl
						label={ __( 'Gutter Spacing', 'htmega-addons' ) }
						value={ attributes.boxGutter }
						onChange={ ( newValue ) => setAttributes( { boxGutter : newValue } ) }
						min={ 0 }
						step={ 1 }
						max={ 200 }
					/>

				</PanelBodySettings>

			</InspectorGeneralControls>

			<InspectorStyleControls>

				<PanelBodySettings title={ __( "Info Box", 'htmega-addons' ) } initialOpen={true}>
					<SelectControl
						label={__('Image Position', 'htmega-addons')}
						value={attributes.boxDirection}
						options={[
							{label: __("Default",'htmega-addons') },
							{label: __("Left Of Content",'htmega-addons'), value: "row"},
							{label: __("Top of Content",'htmega-addons'), value: "column"},
						]}
						onChange={(value) => setAttributes({ boxDirection: value })}
					/>
					<DimensionsControl 
						responsive={true}
						label={ __('Padding', 'htmega-addons') }
						dimensions={ attributes.boxPadding }
						attributesKey={ 'boxPadding' }
						setAttributes={ setAttributes }
					/>
					<DimensionsControl 
						responsive={true}
						label={ __('Margin', 'htmega-addons') }
						dimensions={ attributes.boxMargin }
						attributesKey={ 'boxMargin' }
						setAttributes={ setAttributes }
					/>
					<TabsControl name="boxItem" tabs={[ 'normal', 'hover' ]}>
						<TabsContent name='normal'>
							<ColorControl
								label={__("Background", 'htmega-addons')}
								color={attributes.boxBgColor}
								gradient={attributes.boxBgGradient || true}
								onChangeColor={(color) => setAttributes({
									boxBgColor: color,
									boxBgGradient: 'none'
								})}
								onChangeGradient={(gradient) => setAttributes({
									boxBgColor: 'transparent',
									boxBgGradient: gradient
								})}
								reset={
									defaults.boxBgColor.default !== attributes.boxBgColor
									|| defaults.boxBgGradient.default !== attributes.boxBgGradient
								}
								onReset={() => setAttributes({
									boxBgColor: defaults.boxBgColor.default,
									boxBgGradient: defaults.boxBgGradient.default
								})}
							/>
							<BorderControl
								values={{"borderType": attributes.boxBorderType, "borderWidth": attributes.boxBorderWidth, "borderColor": attributes.boxBorderColor}}
								attributeKeys={{"borderType": "boxBorderType", "borderWidth": "boxBorderWidth", "borderColor": "boxBorderColor"}}
								setAttributes={setAttributes}
							/>
							<DimensionsControl 
								responsive={true}
								label={ __('Border Radius', 'htmega-addons') }
								dimensions={ attributes.boxBorderRadius }
								attributesKey={ 'boxBorderRadius' }
								setAttributes={ setAttributes }
							/>
							<ShadowControl
								value={attributes.boxShadow}
								attributesKey="boxShadow"
								setAttributes={setAttributes}
								reset={defaults.boxShadow.default.color !== attributes.boxShadow.color}
								onReset={() => setAttributes({boxShadow: defaults.boxShadow.default})}
							/>
						</TabsContent>
						<TabsContent name='hover'>
							<ColorControl
								label={__("Background", 'htmega-addons')}
								color={attributes.boxBgColorHover}
								gradient={attributes.boxBgGradientHover || true}
								onChangeColor={(color) => setAttributes({
									boxBgColorHover: color,
									boxBgGradientHover: 'none'
								})}
								onChangeGradient={(gradient) => setAttributes({
									boxBgColorHover: 'transparent',
									boxBgGradientHover: gradient
								})}
								reset={
									defaults.boxBgColorHover.default !== attributes.boxBgColorHover
									|| defaults.boxBgGradientHover.default !== attributes.boxBgGradientHover
								}
								onReset={() => setAttributes({
									boxBgColorHover: defaults.boxBgColorHover.default,
									boxBgGradientHover: defaults.boxBgGradientHover.default
								})}
							/>
							<BorderControl
								values={{"borderType": attributes.boxBorderTypeHover, "borderWidth": attributes.boxBorderWidthHover, "borderColor": attributes.boxBorderColorHover}}
								attributeKeys={{"borderType": "boxBorderTypeHover", "borderWidth": "boxBorderWidthHover", "borderColor": "boxBorderColorHover"}}
								setAttributes={setAttributes}
							/>
							<DimensionsControl 
								responsive={true}
								label={ __('Border Radius', 'htmega-addons') }
								dimensions={ attributes.boxBorderRadiusHover }
								attributesKey={ 'boxBorderRadiusHover' }
								setAttributes={ setAttributes }
							/>
							<ShadowControl
								value={attributes.boxShadowHover}
								attributesKey="boxShadowHover"
								setAttributes={setAttributes}
								reset={defaults.boxShadowHover.default.color !== attributes.boxShadowHover.color}
								onReset={() => setAttributes({boxShadowHover: defaults.boxShadowHover.default})}
							/>
						</TabsContent>
					</TabsControl>
				</PanelBodySettings>

				<PanelBodySettings title={ __( "Box Hover", 'htmega-addons' ) }>
					{attributes.boxStyle === '3' && <ColorControl
						label={__("Box Shape Color", 'htmega-addons')}
						color={attributes.boxHoverShapeColor}
						onChangeColor={(color) => setAttributes({
							boxHoverShapeColor: color
						})}
						reset={
							defaults.boxHoverShapeColor.default !== attributes.boxHoverShapeColor
						}
						onReset={() => setAttributes({
							boxHoverShapeColor: defaults.boxHoverShapeColor.default
						})}
					/>}
					<ColorControl
						label={__("Title Color", 'htmega-addons')}
						color={attributes.boxHoverTitleColor}
						onChangeColor={(color) => setAttributes({
							boxHoverTitleColor: color
						})}
						reset={
							defaults.boxHoverTitleColor.default !== attributes.boxHoverTitleColor
						}
						onReset={() => setAttributes({
							boxHoverTitleColor: defaults.boxHoverTitleColor.default
						})}
					/>
					{attributes.boxStyle === '3' && <ColorControl
						label={__("Title Shape Color", 'htmega-addons')}
						color={attributes.boxHoverTitleShapeColor}
						onChangeColor={(color) => setAttributes({
							boxHoverTitleShapeColor: color
						})}
						reset={
							defaults.boxHoverTitleShapeColor.default !== attributes.boxHoverTitleShapeColor
						}
						onReset={() => setAttributes({
							boxHoverTitleShapeColor: defaults.boxHoverTitleShapeColor.default
						})}
					/>}
					<ColorControl
						label={__("Description Color", 'htmega-addons')}
						color={attributes.boxHoverDescColor}
						onChangeColor={(color) => setAttributes({
							boxHoverDescColor: color
						})}
						reset={
							defaults.boxHoverDescColor.default !== attributes.boxHoverDescColor
						}
						onReset={() => setAttributes({
							boxHoverDescColor: defaults.boxHoverDescColor.default
						})}
					/>
					<TabsControl name="boxItemHover" tabs={[ 'normal', 'hover' ]}>
						<TabsContent name='normal'>
							<ColorControl
								label={__("Button Color", 'htmega-addons')}
								color={attributes.boxHoverButtonColor}
								onChangeColor={(color) => setAttributes({
									boxHoverButtonColor: color
								})}
								reset={
									defaults.boxHoverButtonColor.default !== attributes.boxHoverButtonColor
								}
								onReset={() => setAttributes({
									boxHoverButtonColor: defaults.boxHoverButtonColor.default
								})}
							/>
							<ColorControl
								label={__("Button Border Color", 'htmega-addons')}
								color={attributes.boxHoverButtonBorderColor}
								onChangeColor={(color) => setAttributes({
									boxHoverButtonBorderColor: color
								})}
								reset={
									defaults.boxHoverButtonBorderColor.default !== attributes.boxHoverButtonBorderColor
								}
								onReset={() => setAttributes({
									boxHoverButtonBorderColor: defaults.boxHoverButtonBorderColor.default
								})}
							/>
							<ColorControl
								label={__("Button Background", 'htmega-addons')}
								color={attributes.boxHoverButtonBgColor}
								onChangeColor={(color) => setAttributes({
									boxHoverButtonBgColor: color
								})}
								reset={
									defaults.boxHoverButtonBgColor.default !== attributes.boxHoverButtonBgColor
								}
								onReset={() => setAttributes({
									boxHoverButtonBgColor: defaults.boxHoverButtonBgColor.default
								})}
							/>
						</TabsContent>
						<TabsContent name='hover'>
							<ColorControl
								label={__("Button Color", 'htmega-addons')}
								color={attributes.boxHoverButtonColorHover}
								onChangeColor={(color) => setAttributes({
									boxHoverButtonColorHover: color
								})}
								reset={
									defaults.boxHoverButtonColorHover.default !== attributes.boxHoverButtonColorHover
								}
								onReset={() => setAttributes({
									boxHoverButtonColorHover: defaults.boxHoverButtonColorHover.default
								})}
							/>
							<ColorControl
								label={__("Button Border Color", 'htmega-addons')}
								color={attributes.boxHoverButtonBorderColorHover}
								onChangeColor={(color) => setAttributes({
									boxHoverButtonBorderColorHover: color
								})}
								reset={
									defaults.boxHoverButtonBorderColorHover.default !== attributes.boxHoverButtonBorderColorHover
								}
								onReset={() => setAttributes({
									boxHoverButtonBorderColorHover: defaults.boxHoverButtonBorderColorHover.default
								})}
							/>
							<ColorControl
								label={__("Button Background", 'htmega-addons')}
								color={attributes.boxHoverButtonBgColorHover}
								onChangeColor={(color) => setAttributes({
									boxHoverButtonBgColorHover: color
								})}
								reset={
									defaults.boxHoverButtonBgColorHover.default !== attributes.boxHoverButtonBgColorHover
								}
								onReset={() => setAttributes({
									boxHoverButtonBgColorHover: defaults.boxHoverButtonBgColorHover.default
								})}
							/>
						</TabsContent>
					</TabsControl>
				</PanelBodySettings>

				<PanelBodySettings title={ __( "Thumbnail", 'htmega-addons' ) }>
					<SelectControl
						label={__('Alignment', 'htmega-addons')}
						value={attributes.thumbnailAlignment}
						options={[
							{label: __("Default",'htmega-addons')},
							{label: __("Start",'htmega-addons'), value: "flex-start"},
							{label: __("Center",'htmega-addons'), value: "center"},
							{label: __("End",'htmega-addons'), value: "flex-end"},
						]}
						onChange={(value) => setAttributes({ thumbnailAlignment: value })}
					/>
					<RangeControl
						allowReset
						label={ __( 'Width (px)', 'htmega-addons' ) }
						value={ attributes.thumbnailWidth }
						onChange={ ( newValue ) => setAttributes( { thumbnailWidth : newValue } ) }
						step={ 1 }
						max={ 500 }
					/>
					<RangeControl
						allowReset
						label={ __( 'Height (px)', 'htmega-addons' ) }
						value={ attributes.thumbnailHeight }
						onChange={ ( newValue ) => setAttributes( { thumbnailHeight : newValue } ) }
						step={ 1 }
						max={ 500 }
					/>
					<DimensionsControl 
						responsive={true}
						label={ __('Padding', 'htmega-addons') }
						dimensions={ attributes.thumbnailPadding }
						attributesKey={ 'thumbnailPadding' }
						setAttributes={ setAttributes }
					/>
					<DimensionsControl 
						responsive={true}
						label={ __('Margin', 'htmega-addons') }
						dimensions={ attributes.thumbnailMargin }
						attributesKey={ 'thumbnailMargin' }
						setAttributes={ setAttributes }
					/>
					
					<TabsControl name="boxThumbnail" tabs={[ 'normal', 'hover' ]}>
						<TabsContent name='normal'>
							<ColorControl
								label={__("Background", 'htmega-addons')}
								color={attributes.thumbnailBgColor}
								gradient={attributes.thumbnailBgGradient || true}
								onChangeColor={(color) => setAttributes({
									thumbnailBgColor: color,
									thumbnailBgGradient: 'none'
								})}
								onChangeGradient={(gradient) => setAttributes({
									thumbnailBgColor: 'transparent',
									thumbnailBgGradient: gradient
								})}
								reset={
									defaults.thumbnailBgColor.default !== attributes.thumbnailBgColor
									|| defaults.thumbnailBgGradient.default !== attributes.thumbnailBgGradient
								}
								onReset={() => setAttributes({
									thumbnailBgColor: defaults.thumbnailBgColor.default,
									thumbnailBgGradient: defaults.thumbnailBgGradient.default
								})}
							/>
							<BorderControl
								values={{"borderType": attributes.thumbnailBorderType, "borderWidth": attributes.thumbnailBorderWidth, "borderColor": attributes.thumbnailBorderColor}}
								attributeKeys={{"borderType": "thumbnailBorderType", "borderWidth": "thumbnailBorderWidth", "borderColor": "thumbnailBorderColor"}}
								setAttributes={setAttributes}
							/>
							<DimensionsControl 
								responsive={true}
								label={ __('Border Radius', 'htmega-addons') }
								dimensions={ attributes.thumbnailBorderRadius }
								attributesKey={ 'thumbnailBorderRadius' }
								setAttributes={ setAttributes }
							/>
							<ShadowControl
								value={attributes.thumbnailShadow}
								attributesKey="thumbnailShadow"
								setAttributes={setAttributes}
								reset={defaults.thumbnailShadow.default.color !== attributes.thumbnailShadow.color}
								onReset={() => setAttributes({thumbnailShadow: defaults.thumbnailShadow.default})}
							/>
						</TabsContent>
						<TabsContent name='hover'>
							<ColorControl
								label={__("Background", 'htmega-addons')}
								color={attributes.thumbnailBgColorHover}
								gradient={attributes.thumbnailBgGradientHover || true}
								onChangeColor={(color) => setAttributes({
									thumbnailBgColorHover: color,
									thumbnailBgGradientHover: 'none'
								})}
								onChangeGradient={(gradient) => setAttributes({
									thumbnailBgColorHover: 'transparent',
									thumbnailBgGradientHover: gradient
								})}
								reset={
									defaults.thumbnailBgColorHover.default !== attributes.thumbnailBgColorHover
									|| defaults.thumbnailBgGradientHover.default !== attributes.thumbnailBgGradientHover
								}
								onReset={() => setAttributes({
									thumbnailBgColorHover: defaults.thumbnailBgColorHover.default,
									thumbnailBgGradientHover: defaults.thumbnailBgGradientHover.default
								})}
							/>
							<BorderControl
								values={{"borderType": attributes.thumbnailBorderTypeHover, "borderWidth": attributes.thumbnailBorderWidthHover, "borderColor": attributes.thumbnailBorderColorHover}}
								attributeKeys={{"borderType": "thumbnailBorderTypeHover", "borderWidth": "thumbnailBorderWidthHover", "borderColor": "thumbnailBorderColorHover"}}
								setAttributes={setAttributes}
							/>
							<DimensionsControl 
								responsive={true}
								label={ __('Border Radius', 'htmega-addons') }
								dimensions={ attributes.thumbnailBorderRadiusHover }
								attributesKey={ 'thumbnailBorderRadiusHover' }
								setAttributes={ setAttributes }
							/>
							<ShadowControl
								value={attributes.thumbnailShadowHover}
								attributesKey="thumbnailShadowHover"
								setAttributes={setAttributes}
								reset={defaults.thumbnailShadowHover.default.color !== attributes.thumbnailShadowHover.color}
								onReset={() => setAttributes({thumbnailShadowHover: defaults.thumbnailShadowHover.default})}
							/>
						</TabsContent>
					</TabsControl>
				</PanelBodySettings>

				<PanelBodySettings title={ __( "Content Area", 'htmega-addons' ) }>
					<SelectControl
						label={__('Alignment', 'htmega-addons')}
						value={attributes.contentAlignment}
						options={[
							{label: __("Default",'htmega-addons')},
							{label: __("Left",'htmega-addons'), value: "left"},
							{label: __("Center",'htmega-addons'), value: "center"},
							{label: __("Right",'htmega-addons'), value: "right"},
						]}
						onChange={(value) => setAttributes({ contentAlignment: value })}
					/>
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
				</PanelBodySettings>

				<PanelBodySettings title={ __( "Title", 'htmega-addons' ) }>
					<ColorControl
						label={__("Color", 'htmega-addons')}
						color={attributes.titleColor}
						onChangeColor={(color) => setAttributes({
							titleColor: color
						})}
						reset={
							defaults.titleColor.default !== attributes.titleColor
						}
						onReset={() => setAttributes({
							titleColor: defaults.titleColor.default
						})}
					/>
					{attributes.boxStyle === '3' && <ColorControl
						label={__("Shape Color", 'htmega-addons')}
						color={attributes.titleShapeColor}
						onChangeColor={(color) => setAttributes({
							titleShapeColor: color
						})}
						reset={
							defaults.titleShapeColor.default !== attributes.titleShapeColor
						}
						onReset={() => setAttributes({
							titleShapeColor: defaults.titleShapeColor.default
						})}
					/>}
					<PopoverControl label={__('Typography', 'htmega-addons')} icon='edit' iconSize={18}>
						<RangeControl
							label={ __( 'Font Size (px)', 'htmega-addons' ) }
							value={ attributes.titleFontSize }
							onChange={ ( size ) => setAttributes( { titleFontSize: size } ) }
							min={ 1 }
							step={ 1 }
							max={ 100 }
						/>
						<SelectControl
							label={__('Font Weight', 'htmega-addons')}
							value={attributes.titleFontWeight}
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
							onChange={(value) => setAttributes({ titleFontWeight: value })}
						/>
						<SelectControl
							label={__('Style', 'htmega-addons')}
							value={attributes.titleFontStyle}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Normal",'htmega-addons'), value: "normal"},
								{label: __("Italic",'htmega-addons'), value: "italic"},
							]}
							onChange={(style) => setAttributes({ titleFontStyle: style })}
						/>
						<SelectControl
							label={__('Transform', 'htmega-addons')}
							value={attributes.titleFontTransform}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Capitalize",'htmega-addons'), value: "capitalize"},
								{label: __("Uppercase",'htmega-addons'), value: "uppercase"},
								{label: __("Lowercase",'htmega-addons'), value: "lowercase"},
							]}
							onChange={(transform) => setAttributes({ titleFontTransform: transform })}
						/>
						<SelectControl
							label={__('Decoration', 'htmega-addons')}
							value={attributes.titleFontDecoration}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Underline",'htmega-addons'), value: "underline"},
								{label: __("Overline",'htmega-addons'), value: "overline"},
								{label: __("Line through",'htmega-addons'), value: "line-through"},
							]}
							onChange={(transform) => setAttributes({ titleFontDecoration: transform })}
						/>
						<RangeControl
							label={ __( 'Line Height (px)', 'htmega-addons' ) }
							value={ attributes.titleFontLineHeight }
							onChange={ ( height ) => setAttributes( { titleFontLineHeight: height } ) }
							min={ 1 }
							step={ 1 }
							max={ 100 }
						/>
						<RangeControl
							label={ __( 'Letter Spacing (px)', 'htmega-addons' ) }
							value={ attributes.titleFontLetterSpacing }
							onChange={ ( space ) => setAttributes( { titleFontLetterSpacing: space } ) }
							min={ 0 }
							step={ 0.1 }
							max={ 100 }
						/>
					</PopoverControl>
					<DimensionsControl 
						responsive={true}
						label={ __('Padding', 'htmega-addons') }
						dimensions={ attributes.titlePadding }
						attributesKey={ 'titlePadding' }
						setAttributes={ setAttributes }
					/>
					<DimensionsControl 
						responsive={true}
						label={ __('Margin', 'htmega-addons') }
						dimensions={ attributes.titleMargin }
						attributesKey={ 'titleMargin' }
						setAttributes={ setAttributes }
					/>
				</PanelBodySettings>

				<PanelBodySettings title={ __( "Description", 'htmega-addons' ) }>
					<ColorControl
						label={__("Color", 'htmega-addons')}
						color={attributes.descColor}
						onChangeColor={(color) => setAttributes({
							descColor: color
						})}
						reset={
							defaults.descColor.default !== attributes.descColor
						}
						onReset={() => setAttributes({
							descColor: defaults.descColor.default
						})}
					/>
					<PopoverControl label={__('Typography', 'htmega-addons')} icon='edit' iconSize={18}>
						<RangeControl
							label={ __( 'Font Size (px)', 'htmega-addons' ) }
							value={ attributes.descFontSize }
							onChange={ ( size ) => setAttributes( { descFontSize: size } ) }
							min={ 1 }
							step={ 1 }
							max={ 100 }
						/>
						<SelectControl
							label={__('Font Weight', 'htmega-addons')}
							value={attributes.descFontWeight}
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
							onChange={(value) => setAttributes({ descFontWeight: value })}
						/>
						<SelectControl
							label={__('Style', 'htmega-addons')}
							value={attributes.descFontStyle}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Normal",'htmega-addons'), value: "normal"},
								{label: __("Italic",'htmega-addons'), value: "italic"},
							]}
							onChange={(style) => setAttributes({ descFontStyle: style })}
						/>
						<SelectControl
							label={__('Transform', 'htmega-addons')}
							value={attributes.descFontTransform}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Capitalize",'htmega-addons'), value: "capitalize"},
								{label: __("Uppercase",'htmega-addons'), value: "uppercase"},
								{label: __("Lowercase",'htmega-addons'), value: "lowercase"},
							]}
							onChange={(transform) => setAttributes({ descFontTransform: transform })}
						/>
						<SelectControl
							label={__('Decoration', 'htmega-addons')}
							value={attributes.descFontDecoration}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Underline",'htmega-addons'), value: "underline"},
								{label: __("Overline",'htmega-addons'), value: "overline"},
								{label: __("Line through",'htmega-addons'), value: "line-through"},
							]}
							onChange={(transform) => setAttributes({ descFontDecoration: transform })}
						/>
						<RangeControl
							label={ __( 'Line Height (px)', 'htmega-addons' ) }
							value={ attributes.descFontLineHeight }
							onChange={ ( height ) => setAttributes( { descFontLineHeight: height } ) }
							min={ 1 }
							step={ 1 }
							max={ 100 }
						/>
						<RangeControl
							label={ __( 'Letter Spacing (px)', 'htmega-addons' ) }
							value={ attributes.descFontLetterSpacing }
							onChange={ ( space ) => setAttributes( { descFontLetterSpacing: space } ) }
							min={ 0 }
							step={ 0.1 }
							max={ 100 }
						/>
					</PopoverControl>
					<DimensionsControl 
						responsive={true}
						label={ __('Padding', 'htmega-addons') }
						dimensions={ attributes.descPadding }
						attributesKey={ 'descPadding' }
						setAttributes={ setAttributes }
					/>
					<DimensionsControl 
						responsive={true}
						label={ __('Margin', 'htmega-addons') }
						dimensions={ attributes.descMargin }
						attributesKey={ 'descMargin' }
						setAttributes={ setAttributes }
					/>
				</PanelBodySettings>

				{!attributes.hideButton && <PanelBodySettings title={ __( "Button", 'htmega-addons' ) }>
					<PopoverControl label={__('Typography', 'htmega-addons')} icon='edit' iconSize={18}>
						<RangeControl
							label={ __( 'Font Size (px)', 'htmega-addons' ) }
							value={ attributes.buttonFontSize }
							onChange={ ( size ) => setAttributes( { buttonFontSize: size } ) }
							min={ 1 }
							step={ 1 }
							max={ 100 }
						/>
						<SelectControl
							label={__('Font Weight', 'htmega-addons')}
							value={attributes.buttonFontWeight}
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
							onChange={(value) => setAttributes({ buttonFontWeight: value })}
						/>
						<SelectControl
							label={__('Style', 'htmega-addons')}
							value={attributes.buttonFontStyle}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Normal",'htmega-addons'), value: "normal"},
								{label: __("Italic",'htmega-addons'), value: "italic"},
							]}
							onChange={(style) => setAttributes({ buttonFontStyle: style })}
						/>
						<SelectControl
							label={__('Transform', 'htmega-addons')}
							value={attributes.buttonFontTransform}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Capitalize",'htmega-addons'), value: "capitalize"},
								{label: __("Uppercase",'htmega-addons'), value: "uppercase"},
								{label: __("Lowercase",'htmega-addons'), value: "lowercase"},
							]}
							onChange={(transform) => setAttributes({ buttonFontTransform: transform })}
						/>
						<SelectControl
							label={__('Decoration', 'htmega-addons')}
							value={attributes.buttonFontDecoration}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Underline",'htmega-addons'), value: "underline"},
								{label: __("Overline",'htmega-addons'), value: "overline"},
								{label: __("Line through",'htmega-addons'), value: "line-through"},
							]}
							onChange={(transform) => setAttributes({ buttonFontDecoration: transform })}
						/>
						<RangeControl
							label={ __( 'Line Height (px)', 'htmega-addons' ) }
							value={ attributes.buttonFontLineHeight }
							onChange={ ( height ) => setAttributes( { buttonFontLineHeight: height } ) }
							min={ 1 }
							step={ 1 }
							max={ 100 }
						/>
						<RangeControl
							label={ __( 'Letter Spacing (px)', 'htmega-addons' ) }
							value={ attributes.buttonFontLetterSpacing }
							onChange={ ( space ) => setAttributes( { buttonFontLetterSpacing: space } ) }
							min={ 0 }
							step={ 0.1 }
							max={ 100 }
						/>
					</PopoverControl>
					<DimensionsControl 
						responsive={true}
						label={ __('Padding', 'htmega-addons') }
						dimensions={ attributes.buttonPadding }
						attributesKey={ 'buttonPadding' }
						setAttributes={ setAttributes }
					/>
					<DimensionsControl 
						responsive={true}
						label={ __('Margin', 'htmega-addons') }
						dimensions={ attributes.buttonMargin }
						attributesKey={ 'buttonMargin' }
						setAttributes={ setAttributes }
					/>
					<TabsControl name="boxItem" tabs={[ 'normal', 'hover' ]}>
						<TabsContent name='normal'>
							<ColorControl
								label={__("Color", 'htmega-addons')}
								color={attributes.buttonColor}
								onChangeColor={(color) => setAttributes({
									buttonColor: color
								})}
								reset={
									defaults.buttonColor.default !== attributes.buttonColor
								}
								onReset={() => setAttributes({
									buttonColor: defaults.buttonColor.default
								})}
							/>
							<ColorControl
								label={__("Background", 'htmega-addons')}
								color={attributes.buttonBgColor}
								gradient={attributes.buttonBgGradient || true}
								onChangeColor={(color) => setAttributes({
									buttonBgColor: color,
									buttonBgGradient: 'none'
								})}
								onChangeGradient={(gradient) => setAttributes({
									buttonBgColor: 'transparent',
									buttonBgGradient: gradient
								})}
								reset={
									defaults.buttonBgColor.default !== attributes.buttonBgColor
									|| defaults.buttonBgGradient.default !== attributes.buttonBgGradient
								}
								onReset={() => setAttributes({
									buttonBgColor: defaults.buttonBgColor.default,
									buttonBgGradient: defaults.buttonBgGradient.default
								})}
							/>
							<BorderControl
								values={{"borderType": attributes.buttonBorderType, "borderWidth": attributes.buttonBorderWidth, "borderColor": attributes.buttonBorderColor}}
								attributeKeys={{"borderType": "buttonBorderType", "borderWidth": "buttonBorderWidth", "borderColor": "buttonBorderColor"}}
								setAttributes={setAttributes}
							/>
							<DimensionsControl 
								responsive={true}
								label={ __('Border Radius', 'htmega-addons') }
								dimensions={ attributes.buttonBorderRadius }
								attributesKey={ 'buttonBorderRadius' }
								setAttributes={ setAttributes }
							/>
							<ShadowControl
								value={attributes.buttonShadow}
								attributesKey="buttonShadow"
								setAttributes={setAttributes}
								reset={defaults.buttonShadow.default.color !== attributes.buttonShadow.color}
								onReset={() => setAttributes({buttonShadow: defaults.buttonShadow.default})}
							/>
						</TabsContent>
						<TabsContent name='hover'>
							<ColorControl
								label={__("Color", 'htmega-addons')}
								color={attributes.buttonColorHover}
								onChangeColor={(color) => setAttributes({
									buttonColorHover: color
								})}
								reset={
									defaults.buttonColorHover.default !== attributes.buttonColorHover
								}
								onReset={() => setAttributes({
									buttonColorHover: defaults.buttonColorHover.default
								})}
							/>
							<ColorControl
								label={__("Background", 'htmega-addons')}
								color={attributes.buttonBgColorHover}
								gradient={attributes.buttonBgGradientHover || true}
								onChangeColor={(color) => setAttributes({
									buttonBgColorHover: color,
									buttonBgGradientHover: 'none'
								})}
								onChangeGradient={(gradient) => setAttributes({
									buttonBgColorHover: 'transparent',
									buttonBgGradientHover: gradient
								})}
								reset={
									defaults.buttonBgColorHover.default !== attributes.buttonBgColorHover
									|| defaults.buttonBgGradientHover.default !== attributes.buttonBgGradientHover
								}
								onReset={() => setAttributes({
									buttonBgColorHover: defaults.buttonBgColorHover.default,
									buttonBgGradientHover: defaults.buttonBgGradientHover.default
								})}
							/>
							<BorderControl
								values={{"borderType": attributes.buttonBorderTypeHover, "borderWidth": attributes.buttonBorderWidthHover, "borderColor": attributes.buttonBorderColorHover}}
								attributeKeys={{"borderType": "buttonBorderTypeHover", "borderWidth": "buttonBorderWidthHover", "borderColor": "buttonBorderColorHover"}}
								setAttributes={setAttributes}
							/>
							<DimensionsControl 
								responsive={true}
								label={ __('Border Radius', 'htmega-addons') }
								dimensions={ attributes.buttonBorderRadiusHover }
								attributesKey={ 'buttonBorderRadiusHover' }
								setAttributes={ setAttributes }
							/>
							<ShadowControl
								value={attributes.buttonShadowHover}
								attributesKey="buttonShadowHover"
								setAttributes={setAttributes}
								reset={defaults.buttonShadowHover.default.color !== attributes.buttonShadowHover.color}
								onReset={() => setAttributes({buttonShadowHover: defaults.buttonShadowHover.default})}
							/>
						</TabsContent>
					</TabsControl>
				</PanelBodySettings>}

			</InspectorStyleControls>

		</Fragment>
	);

}

export default Inspector;
