/**
 * Internar dependencies
 */
  import ResponsiveButton from '../responsive-control';

 /**
  * WordPress dependencies
  */
import { Children, isValidElement, cloneElement } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import classnames from 'classnames';

const ALL_SCREENS = [ 'desktop', 'tablet', 'mobile' ];
  
const FieldWrapp = props => {


    const className = classnames( [
		'htmega-control',
		'components-base-control',
		'htmega-field-section',
		props.className,
	] )

    const label = props.label ? props.label : '';
    const hasRepsonsive = !! props.responsive?.length;
    const responsive = props.responsive === 'all' ? ALL_SCREENS : props.responsive;

    /**
     * Render children component
     */
    const renderChildren = Children.map( props.children, ( child ) => {

        if ( !isValidElement( child ) ) return child;
        const props = { ...child.props };

        return cloneElement( child, {
            ...props,
            children: child.props.children,
            colors:[
                { name: 'red', color: '#f00' }
            ]
        });
        
    });
	
	return (
		<div className={ className }>
            <div className='htmega-field-label'>
                { label && <label>{ label }</label> }
                { hasRepsonsive && <ResponsiveButton screens={ responsive } /> }
            </div>
            <div className="htmega-field-wrap">
                {/* { props.children } */}
                { renderChildren }
            </div>
        </div>
	);

}

FieldWrapp.defaultProps = {
	className: '',
	label: '',
	responsive: false
};

export default FieldWrapp;