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

/**
 * Inspector controls
 */
const Inspector = ({ attributes, setAttributes }) => {
	const [ activeClass, setActiveClass ] = useState( false );

	const defaults = blockJson.attributes;

	/* Add ImageGrid*/
	const handleAddImageGrid = () => {
		const imageGridList = [ ...attributes.imageGridList ];
		imageGridList.push( {
			title: __('Image Title', 'htmega-addons'),
			desc: __('Description content here.', 'htmega-addons'),
			image:{
				id:"",
				url:"",
				width: "",
				height: ""
			},
			link: '',
			newTab: false,
			noFollow: false
		} );
		setAttributes( { imageGridList } );
		setActiveClass( ( attributes.imageGridList.length ) );
	};

	/* Remove ImageGrid */
	const handleRemoveImageGrid = ( index ) => {
		const imageGridList = [ ...attributes.imageGridList ];
		imageGridList.splice( index, 1 );
		setAttributes( { imageGridList } );
	};

	/* ImageGrid data update */
	const handleDataChange = ( newValue, dataKey, index ) => {
		const updatedImageGridList = attributes.imageGridList.map((item, i) =>
			i === index ? {
				...item,
				[dataKey]:
					dataKey === 'image'
					? { ...item.image, ...newValue }
					: newValue,
			}
			: item
		);
		setAttributes( { imageGridList: updatedImageGridList } );
	}

	/* Repeater Item hideShow manager */
	const handleHideShow = ( event, index ) => {
		if( index === activeClass ){
			setActiveClass( false );
		}else{
			setActiveClass( index );
		}
	};

	let imageGridListFields;
	if ( attributes.imageGridList.length > 0 ) {
		imageGridListFields = attributes.imageGridList.map( ( item, index ) => {
			return <RepeaterControl key={ index } index={index} isActive={activeClass === index} title={item.title} handleActive={handleHideShow} handleRemove={handleRemoveImageGrid}>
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
			</RepeaterControl>
		});
	}

	return (
		<Fragment>
			<InspectorTabsControl tabs={['general','styles']} />

			<InspectorGeneralControls>

				<PanelBodySettings title={ __( "Image Grid Items", 'htmega-addons' ) } initialOpen={ true }>
					{ imageGridListFields }
					<Button
						variant="secondary"
						icon="plus-alt2"
						onClick={ handleAddImageGrid }
					>
						{ __( 'Add New Item', 'htmega-addons' ) }
					</Button>
				</PanelBodySettings>

				<PanelBodySettings title={ __( "Settings", 'htmega-addons' ) }>
					<SelectControl
						label={__('Style', 'htmega-addons')}
						value={attributes.imageGridStyle}
						options={[
							{label: __("Style One",'htmega-addons'), value: 1},
							{label: __("Style Two",'htmega-addons'), value: 2},
							{label: __("Style Three",'htmega-addons'), value: 3},
							{label: __("Style Four",'htmega-addons'), value: 4},
							{label: __("Style Five",'htmega-addons'), value: 5},
						]}
						onChange={(value) => setAttributes({ imageGridStyle: value })}
					/>
					{attributes.imageGridList.some((item) => item.link !== '') && <TextControl
						label={ __('Link Label', 'htmega-addons') }
						value={ attributes.linkText }
						onChange={ ( newValue ) => setAttributes( {linkText: newValue} ) }
					/>}
					<ColumnControl 
						label={'Column'} 
						attribute={'columns'}
						responsive={true}
						max={ 10 }
					/>
					<RangeControl
						label={ __( 'Gutter Spacing', 'htmega-addons' ) }
						value={ attributes.itemSpace }
						onChange={ ( newValue ) => setAttributes( { itemSpace : newValue } ) }
						min={ 0 }
						step={ 1 }
						max={ 200 }
					/>

				</PanelBodySettings>

			</InspectorGeneralControls>

			<InspectorStyleControls>

				<PanelBodySettings title={ __( "Image Box", 'htmega-addons' ) } initialOpen={true}>
					<ColorControl
						label={__("Overlay Color", 'htmega-addons')}
						color={attributes.itemOverlayColor}
						gradient={attributes.itemOverlayGradient || true}
						onChangeColor={(color) => setAttributes({
							itemOverlayColor: color,
							itemOverlayGradient: 'none'
						})}
						onChangeGradient={(gradient) => setAttributes({
							itemOverlayColor: 'transparent',
							itemOverlayGradient: gradient
						})}
						reset={
							defaults.itemOverlayColor.default !== attributes.itemOverlayColor
							|| defaults.itemOverlayGradient.default !== attributes.itemOverlayGradient
						}
						onReset={() => setAttributes({
							itemOverlayColor: defaults.itemOverlayColor.default,
							itemOverlayGradient: defaults.itemOverlayGradient.default
						})}
					/>
					<DimensionsControl 
						responsive={true}
						label={ __('Border Radius', 'htmega-addons') }
						dimensions={ attributes.itemBorderRadius }
						attributesKey={ 'itemBorderRadius' }
						setAttributes={ setAttributes }
					/>
					<BorderControl
						values={{"borderType": attributes.itemBorderType, "borderWidth": attributes.itemBorderWidth, "borderColor": attributes.itemBorderColor}}
						attributeKeys={{"borderType": "itemBorderType", "borderWidth": "itemBorderWidth", "borderColor": "itemBorderColor"}}
						setAttributes={setAttributes}
					/>
					<ShadowControl
						value={attributes.itemShadow}
						attributesKey="itemShadow"
						setAttributes={setAttributes}
						reset={defaults.itemShadow.default.color !== attributes.itemShadow.color}
						onReset={() => setAttributes({itemShadow: defaults.itemShadow.default})}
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
					<ColorControl
						label={__("Background", 'htmega-addons')}
						color={attributes.titleBgColor}
						gradient={attributes.titleBgGradient || true}
						onChangeColor={(color) => setAttributes({
							titleBgColor: color,
							titleBgGradient: 'none'
						})}
						onChangeGradient={(gradient) => setAttributes({
							titleBgColor: 'transparent',
							titleBgGradient: gradient
						})}
						reset={
							defaults.titleBgColor.default !== attributes.titleBgColor
							|| defaults.titleBgGradient.default !== attributes.titleBgGradient
						}
						onReset={() => setAttributes({
							titleBgColor: defaults.titleBgColor.default,
							titleBgGradient: defaults.titleBgGradient.default
						})}
					/>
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
							min={ 1 }
							step={ 1 }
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

				{attributes.imageGridStyle === "4" && <PanelBodySettings title={ __( "Description", 'htmega-addons' ) }>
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
							min={ 1 }
							step={ 1 }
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
				</PanelBodySettings>}

				{(attributes.imageGridStyle === "1" || attributes.imageGridStyle === "3") && <PanelBodySettings title={ __( "Read More", 'htmega-addons' ) }>
					<PopoverControl label={__('Typography', 'htmega-addons')} icon='edit' iconSize={18}>
						<RangeControl
							label={ __( 'Font Size (px)', 'htmega-addons' ) }
							value={ attributes.linkFontSize }
							onChange={ ( size ) => setAttributes( { linkFontSize: size } ) }
							min={ 1 }
							step={ 1 }
							max={ 100 }
						/>
						<SelectControl
							label={__('Font Weight', 'htmega-addons')}
							value={attributes.linkFontWeight}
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
							onChange={(value) => setAttributes({ linkFontWeight: value })}
						/>
						<SelectControl
							label={__('Style', 'htmega-addons')}
							value={attributes.linkFontStyle}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Normal",'htmega-addons'), value: "normal"},
								{label: __("Italic",'htmega-addons'), value: "italic"},
							]}
							onChange={(style) => setAttributes({ linkFontStyle: style })}
						/>
						<SelectControl
							label={__('Transform', 'htmega-addons')}
							value={attributes.linkFontTransform}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("Capitalize",'htmega-addons'), value: "capitalize"},
								{label: __("Uppercase",'htmega-addons'), value: "uppercase"},
								{label: __("Lowercase",'htmega-addons'), value: "lowercase"},
							]}
							onChange={(transform) => setAttributes({ linkFontTransform: transform })}
						/>
						<SelectControl
							label={__('Decoration', 'htmega-addons')}
							value={attributes.linkFontDecoration}
							options={[
								{label: __("Default",'htmega-addons')},
								{label: __("None",'htmega-addons'), value: "none"},
								{label: __("Underline",'htmega-addons'), value: "underline"},
								{label: __("Overline",'htmega-addons'), value: "overline"},
								{label: __("Line through",'htmega-addons'), value: "line-through"},
							]}
							onChange={(transform) => setAttributes({ linkFontDecoration: transform })}
						/>
						<RangeControl
							label={ __( 'Line Height (px)', 'htmega-addons' ) }
							value={ attributes.linkFontLineHeight }
							onChange={ ( height ) => setAttributes( { linkFontLineHeight: height } ) }
							min={ 1 }
							step={ 1 }
							max={ 100 }
						/>
						<RangeControl
							label={ __( 'Letter Spacing (px)', 'htmega-addons' ) }
							value={ attributes.linkFontLetterSpacing }
							onChange={ ( space ) => setAttributes( { linkFontLetterSpacing: space } ) }
							min={ 1 }
							step={ 1 }
							max={ 100 }
						/>
					</PopoverControl>
					<DimensionsControl 
						responsive={true}
						label={ __('Padding', 'htmega-addons') }
						dimensions={ attributes.linkPadding }
						attributesKey={ 'linkPadding' }
						setAttributes={ setAttributes }
					/>
					<DimensionsControl 
						responsive={true}
						label={ __('Border Radius', 'htmega-addons') }
						dimensions={ attributes.linkBorderRadius }
						attributesKey={ 'linkBorderRadius' }
						setAttributes={ setAttributes }
					/>
					<TabsControl name="linkContainer" tabs={[ 'normal', 'hover' ]}>
						<TabsContent name='normal'>
							<ColorControl
								label={__("Color", 'htmega-addons')}
								color={attributes.linkColor}
								onChangeColor={(color) => setAttributes({
									linkColor: color
								})}
								reset={
									defaults.linkColor.default !== attributes.linkColor
								}
								onReset={() => setAttributes({
									linkColor: defaults.linkColor.default
								})}
							/>
							<ColorControl
								label={__("Background", 'htmega-addons')}
								color={attributes.linkBgColor}
								gradient={attributes.linkBgGradient || true}
								onChangeColor={(color) => setAttributes({
									linkBgColor: color,
									linkBgGradient: 'none'
								})}
								onChangeGradient={(gradient) => setAttributes({
									linkBgColor: 'transparent',
									linkBgGradient: gradient
								})}
								reset={
									defaults.linkBgColor.default !== attributes.linkBgColor
									|| defaults.linkBgGradient.default !== attributes.linkBgGradient
								}
								onReset={() => setAttributes({
									linkBgColor: defaults.linkBgColor.default,
									linkBgGradient: defaults.linkBgGradient.default
								})}
							/>
							<BorderControl
								values={{"borderType": attributes.linkBorderType, "borderWidth": attributes.linkBorderWidth, "borderColor": attributes.linkBorderColor}}
								attributeKeys={{"borderType": "linkBorderType", "borderWidth": "linkBorderWidth", "borderColor": "linkBorderColor"}}
								setAttributes={setAttributes}
							/>
							<ShadowControl
								value={attributes.linkShadow}
								attributesKey="linkShadow"
								setAttributes={setAttributes}
								reset={defaults.linkShadow.default.color !== attributes.linkShadow.color}
								onReset={() => setAttributes({linkShadow: defaults.linkShadow.default})}
							/>
						</TabsContent>
						<TabsContent name='hover'>
							<ColorControl
								label={__("Color", 'htmega-addons')}
								color={attributes.linkColorHover}
								onChangeColor={(color) => setAttributes({
									linkColorHover: color
								})}
								reset={
									defaults.linkColorHover.default !== attributes.linkColorHover
								}
								onReset={() => setAttributes({
									linkColorHover: defaults.linkColorHover.default
								})}
							/>
							<ColorControl
								label={__("Background", 'htmega-addons')}
								color={attributes.linkBgColorHover}
								gradient={attributes.linkBgGradientHover || true}
								onChangeColor={(color) => setAttributes({
									linkBgColorHover: color,
									linkBgGradientHover: 'none'
								})}
								onChangeGradient={(gradient) => setAttributes({
									linkBgColorHover: 'transparent',
									linkBgGradientHover: gradient
								})}
								reset={
									defaults.linkBgColorHover.default !== attributes.linkBgColorHover
									|| defaults.linkBgGradientHover.default !== attributes.linkBgGradientHover
								}
								onReset={() => setAttributes({
									linkBgColorHover: defaults.linkBgColorHover.default,
									linkBgGradientHover: defaults.linkBgGradientHover.default
								})}
							/>
							<BorderControl
								values={{"borderType": attributes.linkBorderTypeHover, "borderWidth": attributes.linkBorderWidthHover, "borderColor": attributes.linkBorderColorHover}}
								attributeKeys={{"borderType": "linkBorderTypeHover", "borderWidth": "linkBorderWidthHover", "borderColor": "linkBorderColorHover"}}
								setAttributes={setAttributes}
							/>
							<ShadowControl
								value={attributes.linkShadowHover}
								attributesKey="linkShadowHover"
								setAttributes={setAttributes}
								reset={defaults.linkShadowHover.default.color !== attributes.linkShadowHover.color}
								onReset={() => setAttributes({linkShadowHover: defaults.linkShadowHover.default})}
							/>
						</TabsContent>
					</TabsControl>
				</PanelBodySettings>}

			</InspectorStyleControls>

		</Fragment>
	);

}

export default Inspector;
