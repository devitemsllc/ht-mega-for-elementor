/**
 * As we are using hash based navigation, hack fix
 * to highlight the current selected menu
 *
 * Requires jQuery
 */
 function menuFix(slug, routers = []) {
    var $ = jQuery;

    let menuRoot = $('#toplevel_page_' + slug);
    let currentUrl = window.location.href;
    let currentPath = currentUrl.substr( currentUrl.indexOf('admin.php') );
    let currentPathRoute = currentPath.substring(currentPath.indexOf('/') + 1);

    menuRoot.on('click', 'a', function() {
        var self = $(this);

        $('ul.wp-submenu li', menuRoot).removeClass('current');

        if ( self.hasClass('wp-has-submenu') ) {
            $('li.wp-first-item', menuRoot).addClass('current');
        } else {
            self.parents('li').addClass('current');
        }
    });

    $('ul.wp-submenu a', menuRoot).each(function(index, el) {
        if ( $(el).attr( 'href' ) === currentPath ) {
            $(el).parent().addClass('current');
            return;
        }else{
            if( routers.indexOf( currentPathRoute ) != -1 ){
                $('li.wp-first-item', menuRoot).addClass('current');
                return;
            }
        }
    });
}

export default menuFix;