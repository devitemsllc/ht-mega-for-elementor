<template>
	<div class="htmega-opt-sub-sections-wrapper">
		<div class="htmega-opt-subnav" v-if="sections.length > 0">
			<ul class="htmega-opt-subnav-list">
				<li v-for="item in sections" :key="item.path" class="htmega-opt-subnav-item">
					<router-link
						v-if="item.name"
						:to="item.path"
						class="htmega-opt-subnav-link"
						exact-active-class="is-active"
					>{{ item.name }}</router-link>
				</li>
			</ul>
		</div>
		<router-view :model="model" :content="content"></router-view>
	</div>
</template>

<script>
    export default {
        name: 'SubTabNavigation',
        props: {
            sections: [Object, Array, Boolean],
            model: {},
            content: {},
            parentName: String,
            parentPath: String
        }
    }
</script>

<style>
.htmega-opt-subnav {
    background: #ffffff;
    border-bottom: 1px solid #e6e8ec;
    margin-bottom: 30px;
}

.htmega-opt-subnav-list {
    display: flex;
    flex-wrap: wrap;
    gap: 0;
    list-style: none;
    margin: 0;
    padding: 0;
}

.htmega-opt-subnav-item {
    display: flex;
}

.htmega-opt-subnav-link {
    display: inline-flex;
    align-items: center;
    padding: 8px 0;
    border-bottom: 2px solid transparent;
    margin-bottom: -1px;
    margin-right: 24px;
    color: #72777c;
    font-size: 14px;
    font-weight: 400;
    text-decoration: none;
    transition: color 0.15s ease, border-color 0.15s ease;
    white-space: nowrap;
}

.htmega-opt-subnav-link:hover {
    color: #1d2327;
    text-decoration: none;
}

.htmega-opt-subnav-link.is-active {
    color: #1d2327;
    font-weight: 600;
    border-bottom-color: #409eff;
}
</style>
