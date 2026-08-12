/**
 * Internar dependencies
 */

 /**
  * WordPress dependencies
  */
import { __ } from '@wordpress/i18n';
import classnames from 'classnames';

const TabsContent = props => {

    const className = classnames( [
		'htmega-group-tabs-content',
		props.className,
	] );

	return (
		<div className={ className }>
            { props.children }
        </div>
	);
}

TabsContent.defaultProps = {
	className: '',
};

TabsContent.displayName = "TabsContent";

export default TabsContent;