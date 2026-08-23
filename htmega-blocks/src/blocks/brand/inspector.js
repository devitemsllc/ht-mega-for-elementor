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
	BaseControl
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

/**
 * Inspector controls
 */
const Inspector = ({ attributes, setAttributes }) => {
	const [ activeClass, setActiveClass ] = useState( false );

	const defaults = blockJson.attributes;

	/* Add Brand*/
	const handleAddBrand = () => {
		const brandList = [ ...attributes.brandList ];
		brandList.push( {
			title: __('Logo Title', 'htmega-addons'),
			image: { id: '', url: '' },
			link: ''
		} );
		setAttributes( { brandList } );
		setActiveClass( ( attributes.brandList.length ) );
	};

	/* Remove Brand */
	const handleRemoveBrand = ( index ) => {
		const brandList = [ ...attributes.brandList ];
		brandList.splice( index, 1 );
		setAttributes( { brandList } );
	};

	/* Brand data update */
	const handleDataChange = ( newValue, dataKey, index ) => {
		const updatedBrandList = attributes.brandList.map((brand, i) =>
			i === index ? {
				...brand,
				[dataKey]:
					dataKey === 'image'
					? { ...brand.image, ...newValue }
					: newValue,
			}
			: brand
		);
		setAttributes( { brandList: updatedBrandList } );
	}

	/* Repeater Item hideShow manager */
	const handleHideShow = ( event, index ) => {
		if( index === activeClass ){
			setActiveClass( false );
		}else{
			setActiveClass( index );
		}
	};

	let brandListFields;
	if ( attributes.brandList.length > 0 ) {
		brandListFields = attributes.brandList.map( ( brand, index ) => {
			return <RepeaterControl key={ index } index={index} isActive={activeClass === index} title={brand.title} handleActive={handleHideShow} handleRemove={handleRemoveBrand}>
				<TextControl
					label={ __( 'Title', 'htmega-addons' ) }
					className="htmega__marker-title"
					placeholder={ __('Title', 'htmega-addons') }
					value={ brand.title }
					onChange={ ( newValue ) => handleDataChange( newValue, 'title', index ) }
				/>
				<MediaUploadControl 
					title={__('Choose Image', 'htmega-addons')}
					ImageData = { brand.image }
					onChange={ ( newValue ) => handleDataChange( newValue, 'image', index ) }
				/>
				<BaseControl className='htmega-link-control'>
					<PopoverControl icon='admin-links' iconSize={16} label={ __('Link', 'htmega-addons') } alt={ __('Link Options', 'htmega-addons') }>
						<ToggleControl
							label={ __('Open in new Tab', 'htmega-addons') }
							checked={ brand.newTab }
							onChange={ () => handleDataChange( !brand.newTab, 'newTab', index ) }
						/>
						<ToggleControl
							label={ __('Add no follow', 'htmega-addons') }
							checked={ brand.noFollow }
							onChange={ () => handleDataChange( !brand.noFollow, 'noFollow', index ) }
						/>
					</PopoverControl>
					<TextControl
						value={ brand.link }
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

				<PanelBodySettings title={ __( "Brand Items", 'htmega-addons' ) } initialOpen={ true }>
					{ brandListFields }
					<Button
						variant="secondary"
						icon="plus-alt2"
						onClick={ handleAddBrand }
					>
						{ __( 'Add New Item', 'htmega-addons' ) }
					</Button>
				</PanelBodySettings>

				<PanelBodySettings title={ __( "Settings", 'htmega-addons' ) }>

					<SelectControl
						label={ __( 'Style', 'htmega-addons' ) }
						value={ attributes.brandStyle }
						options={[
							{ label: __("Style One", 'htmega-addons'), value: 1 },
							{ label: __("Style Two", 'htmega-addons'), value: 2 },
							{ label: __("Style Three", 'htmega-addons'), value: 3 },
							{ label: __("Style Four", 'htmega-addons'), value: 4 },
							{ label: __("Style Five", 'htmega-addons'), value: 5 },
						]}
						onChange={ ( style ) => setAttributes( { brandStyle: style } ) }
					/>

					{ attributes.slider !== true && 
						<ColumnControl 
							label={'Column'} 
							attribute={'columns'}
							responsive={true}
							max={ 10 }
						/>
					}
					<RangeControl
						label={ __( 'Gutter Spacing', 'htmega-addons' ) }
						value={ attributes.itemSpace }
						onChange={ ( newValue ) => setAttributes( { itemSpace : newValue } ) }
						min={ 0 }
						step={ 1 }
						max={ 200 }
					/>
					<ToggleControl
						label={ __('Slider', 'htmega-addons') }
						checked={ attributes.slider }
						onChange={ () => setAttributes( { slider: ! attributes.slider } ) }
					/>

				</PanelBodySettings>

				{ attributes.slider === true && 
					<PanelBodySettings title={ __( "Slider Options", 'htmega-addons' ) }>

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
								onChange={ ( slautoplaySpeed ) => setAttributes( { autoplaySpeed: slautoplaySpeed } ) }
								min={ 1 }
								step={ 1 }
								max={ 100000 }
							/>
							<RangeControl
								label={ __( 'Autoplay animation speed', 'htmega-addons' ) }
								value={ attributes.animationSpeed }
								onChange={ ( slanimationSpeed ) => setAttributes( { animationSpeed: slanimationSpeed } ) }
								min={ 1 }
								step={ 1 }
								max={ 100000 }
							/>
						</Fragment>}
						
						<PopoverControl icon='admin-generic' iconSize={16} label={ __("Slider Items", 'htmega-addons') } alt={ __("Slider Items", 'htmega-addons') }>
							<FieldHeading label={ __('Desktop Screen', 'htmega-addons') } />
							<RangeControl
								label={ __( 'Items', 'htmega-addons' ) }
								value={ attributes.sliderItems }
								onChange={ ( slitems ) => setAttributes( { sliderItems: slitems } ) }
								min={ 1 }
								step={ 1 }
								max={ 8 }
							/>
							<RangeControl
								label={ __( 'Item to scroll', 'htmega-addons' ) }
								value={ attributes.scrollColumns }
								onChange={ ( slscrollItem ) => setAttributes( { scrollColumns: slscrollItem } ) }
								min={ 1 }
								step={ 1 }
								max={ 8 }
							/>
							
							<FieldHeading label={ __('Tablet Screen', 'htmega-addons') } />
							<RangeControl
								label={ __( 'Items', 'htmega-addons' ) }
								value={ attributes.tabletDisplayColumns }
								onChange={ ( sltabletDisplayColumns ) => setAttributes( { tabletDisplayColumns: sltabletDisplayColumns } ) }
								min={ 1 }
								step={ 1 }
								max={ 8 }
							/>
							<RangeControl
								label={ __( 'Item to scroll', 'htmega-addons' ) }
								value={ attributes.tabletScrollColumns }
								onChange={ ( sltabletScrollColumns ) => setAttributes( { tabletScrollColumns: sltabletScrollColumns } ) }
								min={ 1 }
								step={ 1 }
								max={ 8 }
							/>
							<RangeControl
								label={ __( 'Screen Resolution', 'htmega-addons' ) }
								value={ attributes.tabletWidth }
								onChange={ ( sltabletWidth ) => setAttributes( { tabletWidth: sltabletWidth } ) }
								min={ 750 }
								step={ 1 }
								max={ 1000 }
							/>

							<FieldHeading label={ __('Mobile Phone Screen', 'htmega-addons') } />
							<RangeControl
								label={ __( 'Items', 'htmega-addons' ) }
								value={ attributes.mobileDisplayColumns }
								onChange={ ( slMobileDisplayColumns ) => setAttributes( { mobileDisplayColumns: slMobileDisplayColumns } ) }
								min={ 1 }
								step={ 1 }
								max={ 8 }
							/>
							<RangeControl
								label={ __( 'Item to scroll', 'htmega-addons' ) }
								value={ attributes.mobileScrollColumns }
								onChange={ ( slMobileScrollColumns ) => setAttributes( { mobileScrollColumns: slMobileScrollColumns } ) }
								min={ 1 }
								step={ 1 }
								max={ 8 }
							/>
							<RangeControl
								label={ __( 'Screen Resolution', 'htmega-addons' ) }
								value={ attributes.mobileWidth }
								onChange={ ( slMobileWidth ) => setAttributes( { mobileWidth: slMobileWidth } ) }
								min={ 380 }
								step={ 1 }
								max={ 740 }
							/>
						</PopoverControl>

					</PanelBodySettings>
				}

			</InspectorGeneralControls>

			<InspectorStyleControls>

				<PanelBodySettings title={ __( "Brand Item", 'htmega-addons' ) } initialOpen={true}>

					<TabsControl name="brandItem">

						<TabsContent name='normal'>
							<ColorControl
								label="Background Color"
								color={attributes.brandBGColor}
								gradient={attributes.brandBGGradient || true}
								onChangeColor={(color) => setAttributes({
									brandBGColor: color,
									brandBGGradient: 'none'
								})}
								onChangeGradient={(gradient) => setAttributes({
									brandBGColor: 'transparent',
									brandBGGradient: gradient
								})}
								reset={'transparent' !== attributes.brandBGColor || 'none' !== attributes.brandBGGradient}
								onReset={() => setAttributes({
									brandBGColor: defaults.brandBGColor.default,
									brandBGGradient: defaults.brandBGGradient.default
								})}
							/>
							{!attributes.slider && <ShadowControl
								value={attributes.brandShadow}
								attributesKey="brandShadow"
								setAttributes={setAttributes}
								reset={defaults.brandShadow.default.color !== attributes.brandShadow.color}
								onReset={() => setAttributes({brandShadow: defaults.brandShadow.default})}
							/>}
							<BorderControl
								values={{"borderType": attributes.brandBorderType, "borderWidth": attributes.brandBorderWidth, "borderColor": attributes.brandBorderColor}}
								attributeKeys={{"borderType": "brandBorderType", "borderWidth": "brandBorderWidth", "borderColor": "brandBorderColor"}}
								setAttributes={setAttributes}
							/>
							<DimensionsControl 
								responsive={true}
								label = { __('Border Radius', 'htmega-addons') }
								dimensions = { attributes.brandBorderRadius }
								attributesKey = { 'brandBorderRadius' }
								setAttributes = { setAttributes }
							/>
							<DimensionsControl 
								responsive={true}
								label = { __('Padding', 'htmega-addons') }
								dimensions = { attributes.brandPadding }
								attributesKey = { 'brandPadding' }
								setAttributes = { setAttributes }
							/>
						</TabsContent>
						<TabsContent name='hover'>
							<ColorControl
								label="Background Color"
								color={attributes.brandHoverBGColor}
								gradient={attributes.brandHoverBGGradient || true}
								onChangeColor={(color) => setAttributes({
									brandHoverBGColor: color,
									brandHoverBGGradient: 'none'
								})}
								onChangeGradient={(gradient) => setAttributes({
									brandHoverBGColor: 'transparent',
									brandHoverBGGradient: gradient
								})}
								reset={'transparent' !== attributes.brandHoverBGColor || 'none' !== attributes.brandHoverBGGradient}
								onReset={() => setAttributes({
									brandHoverBGColor: defaults.brandHoverBGColor.default,
									brandHoverBGGradient: defaults.brandHoverBGGradient.default
								})}
							/>
							{!attributes.slider && <ShadowControl
								value={attributes.brandHoverShadow}
								attributesKey="brandHoverShadow"
								setAttributes={setAttributes}
								reset={defaults.brandShadow.default.color !== attributes.brandHoverShadow.color}
								onReset={() => setAttributes({brandHoverShadow: defaults.brandHoverShadow.default})}
							/>}
							<BorderControl
								values={{"borderType": attributes.brandHoverBorderType, "borderWidth": attributes.brandHoverBorderWidth, "borderColor": attributes.brandHoverBorderColor}}
								attributeKeys={{"borderType": "brandHoverBorderType", "borderWidth": "brandHoverBorderWidth", "borderColor": "brandHoverBorderColor"}}
								setAttributes={setAttributes}
							/>
							<DimensionsControl 
								responsive={true}
								label = { __('Border Radius', 'htmega-addons') }
								dimensions = { attributes.brandHoverBorderRadius }
								attributesKey = { 'brandHoverBorderRadius' }
								setAttributes = { setAttributes }
							/>
							<DimensionsControl 
								responsive={true}
								label = { __('Padding', 'htmega-addons') }
								dimensions = { attributes.brandHoverPadding }
								attributesKey = { 'brandHoverPadding' }
								setAttributes = { setAttributes }
							/>
						</TabsContent>

					</TabsControl>

				</PanelBodySettings>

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
							<TabsControl name="slidernavigation">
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
							<TabsControl name="sliderpagination" tabs={['normal','active']}>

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
