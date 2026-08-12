import { cssCreator } from './css-creator';

// Send CSS to API Request
function API_fetch( postId, blockCss, hasBlocks ) {
	return wp.apiFetch({
		path: '/htmega/v1/save_css',
		method: 'POST',
		data: { 
			block_css : blockCss, 
			post_id : postId,
			has_block : hasBlocks 
		}
	}).then( function(data) {
		return data;
	} );
};

// Generater Block CSS
var allCSS = '';
function innerBlocks( blocks ) {
	var type = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
	if ( type == true ) {
		allCSS = '';
		type = false;
	}

	blocks.map( function( block ) {
		var attributes 	= block.attributes,
		name 			= block.name,
		blockName 		= name.split('/');

		if ( blockName[0] === 'htmega' && attributes.blockUniqId ) {
			allCSS += cssCreator( attributes, name, attributes.blockUniqId, true );
		}

		if ( block.innerBlocks && block.innerBlocks.length > 0 ) {
			innerBlocks( block.innerBlocks );
		}

	});

	return allCSS;
}

// Check Has HtMega Block
function isHtMegaBlock( blocks ) {
	var hasBlocks = false;

	function innerBlocks( blocks ) {
		blocks.forEach( function ( block ) {
			if ( block.name.indexOf('htmega/') != -1 ) {
				hasBlocks = true;
			}
			if ( block.innerBlocks && block.innerBlocks.length > 0 ) {
				innerBlocks( block.innerBlocks );
			}
		});
	}
	innerBlocks( blocks );

	return hasBlocks;
}

// CSS Appened
function getData( postId ) {
	wp.apiFetch({
		path: '/htmega/v1/get_post',
		method: 'POST',
		data: { 
			post_id: postId
		}
	}).then(function (response) {
		if (response.success) {
			var innerBlock = innerBlocks( wp.blocks.parse( response.data ), true );
			if ( innerBlock.css ) {
				wp.apiFetch({
					path: '/htmega/v1/appened_css',
					method: 'POST',
					data: { 
						inner_css: innerBlock.css, 
						post_id: select('core/block-editor').getCurrentPostId() 
					} 
				}).then(function (res) {
						if ( res.success ) {
							// Block CSS Save
						}
					});
				}
			}
	});
};


function parseBlock( blocks ) {
	blocks.forEach( function( block ) {
		if ( block.name.indexOf('core/block') != -1 ) {
			getData( block.attributes.ref );
		}
		if ( block.innerBlocks && block.innerBlocks.length > 0 ) {
			parseBlock( block.innerBlocks );
		}
	});
}

// CSS Data Save
function ParseCss() {
	
	var all_blocks 			= wp.data.select('core/block-editor').getBlocks(),
		wpDataSelect 		= wp.data.select('core/editor'),
		getCurrentPostId 	= wpDataSelect.getCurrentPostId;

	var hasBlocks = isHtMegaBlock( all_blocks );
	var blockCss  = innerBlocks( all_blocks, true );

	parseBlock( all_blocks );
	API_fetch( getCurrentPostId(), blockCss, hasBlocks ).then( function (data) {} );

};

// Fire cssManager;
function cssManager( selecTor ) {
	var $ = jQuery;

	if( selecTor == ''){
		ParseCss();
	}else{
		$('body').on( 'click', selecTor, function(e){
			ParseCss();
		});
	}

}
export default cssManager;