/**
 * WordPress dependencies
 */
import { registerBlockType } from '@wordpress/blocks';

/**
 * Internal Dependency
 */
// Register Our Category
import './utils/block-category';
// CSS File Manager
import cssManager from './utils/css-manager';
// MetaBoxes
import './global-settings/meta-box';

// Common Blocks
import * as hero2025 from './blocks/hero-2025';
import * as about2025 from './blocks/about-2025';
import * as services2025 from './blocks/services-2025';
import * as testimonials2025 from './blocks/testimonials-2025';
import * as pricing2025 from './blocks/pricing-2025';
import * as stats2025 from './blocks/stats-2025';
import * as cta2025 from './blocks/cta-2025';
import * as team2025 from './blocks/team-2025';
import * as faq2025 from './blocks/faq-2025';
import * as blog2025 from './blocks/blog-2025';
import * as contact2025 from './blocks/contact-2025';
import * as brand from './blocks/brand';
import * as accordion from './blocks/accordion';
import * as accordionCard from './blocks/accordion-card';
import * as team from './blocks/team';
import * as imageGrid from './blocks/image-grid';
import * as infoBox from './blocks/info-box';
import * as buttons from './blocks/buttons';
import * as button from './blocks/button';
import * as sectionTitle from './blocks/section-title';
import * as callToAction from './blocks/cta';
import * as testimonial from './blocks/testimonial';
import * as tab from './blocks/tab';
import * as tabContent from './blocks/tab-content';

/* Get all the htmega blocks in an array */
const getHtmegaAllBlocks = () => [

	// Common
	hero2025,
	about2025,
	services2025,
	testimonials2025,
	pricing2025,
	stats2025,
	cta2025,
	team2025,
	faq2025,
	blog2025,
	contact2025,
	brand,
	accordion,
	accordionCard,
	team,
	imageGrid,
	infoBox,
	buttons,
	button,
	sectionTitle,
	callToAction,
	testimonial,
	tab,
	tabContent
];


// Register Block
const registerBlock = ( block ) => {
	if ( ! block ) {
		return;
	}

	var blockNameGenarate = block.name;
	blockNameGenarate = blockNameGenarate.replace("htmega/", "");

	if( htmegaData.options.indexOf( blockNameGenarate ) == -1 ){
		return;
	}

	const { name, category, settings } = block;

	registerBlockType( name, {
		category: category,
		...settings,
	} );

};

/* Register Blocks */
export const registerHtmegaBlocks = () => {
	getHtmegaAllBlocks().forEach( registerBlock );
};
registerHtmegaBlocks();

// CSS Generate
cssManager('.components-button.editor-post-publish-button.editor-post-publish-button__button.is-primary,.block-editor-post-preview__dropdown button');