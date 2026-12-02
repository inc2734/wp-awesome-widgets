<?php
/**
 * @package inc2734/wp-awesome-widgets
 * @author inc2734
 * @license GPL-2.0+
 */

$anchor = ! empty( $instance['anchor'] )
	? $instance['anchor']
	: 'wpaw-profile-box-' . $widget_args['widget_id'];

// WordPress decodes octal escapes before passing shortcode attributes to filters.
$shortcode_title = strtr(
	(string) $instance['title'],
	array(
		'"'  => '\042',
		'&'  => '\046',
		'<'  => '\074',
		'>'  => '\076',
		'['  => '\133',
		'\\' => '\134',
		']'  => '\135',
	)
);
?>

<?php echo wp_kses_post( $widget_args['before_widget'] ); ?>

	<div
		class="wpaw-profile-box wpaw-profile-box--<?php echo esc_attr( $widget_args['widget_id'] ); ?>"
		id="<?php echo esc_attr( $anchor ); ?>"
		>

		<?php echo do_shortcode( '[wp_profile_box title="' . $shortcode_title . '"]' ); ?>
	</div>

<?php echo wp_kses_post( $widget_args['after_widget'] ); ?>
