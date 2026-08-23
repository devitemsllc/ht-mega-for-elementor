import previewImage from '@assets/images/preview/cta.png';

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
		return <img src={previewImage} alt='Call To Action' width='100%' />
	}

	/**
	 * Class Control
	 */
	const ctaClasses = classnames(
		className,
		`htmega-block-${attributes.blockUniqId}`,
		'htmega-cta',
		`htmega-cta-${attributes.style}`
	);

	const Cta = styled.div``
	const Title = styled.h2``
	const Description = styled.div``

	const allCss = cssCreator(attributes, name, attributes.blockUniqId, true);
	return (
		<Fragment>
			<Inspector attributes={attributes} setAttributes={setAttributes} />
			<Cta className={ctaClasses}>
				<div className='htmega-cta-content'>
					{attributes.showSubTitle && <span className='htmega-cta-sub-title' dangerouslySetInnerHTML={{ __html: attributes.subTitle }} />}
					{attributes.showTitle && <Title className='htmega-cta-title' as={attributes.titleTag} dangerouslySetInnerHTML={{ __html: attributes.title }} />}
					{attributes.showDescription && <Description className='htmega-cta-desc' dangerouslySetInnerHTML={{ __html: attributes.description }} />}
				</div>
				{(attributes.showPrimaryButton || attributes.showSecondaryButton) && <div className='htmega-cta-button-group'>
					{attributes.showPrimaryButton && <div className='htmega-cta-button htmega-cta-button-primary'>{attributes.primaryButton.label}</div>}
					{attributes.showSecondaryButton && <div className='htmega-cta-button htmega-cta-button-secondary'>{attributes.secondaryButton.label}</div>}
				</div>}
			</Cta>
			<style>
				{allCss}
			</style>
		</Fragment>
	);
}
export default Edit;
