import { RouteRecordRaw } from 'vue-router';
import { Layout, ParentLayout } from '@/router/constant';
import { WalletOutlined } from '@vicons/antd';
import { renderIcon, renderNew } from '@/utils';

const routeName = 'assets';

const routes: Array<RouteRecordRaw> = [
  {
    path: '/assets',
    name: routeName,
    component: Layout,
    redirect: '/assets/purchase_orders',
    meta: {
      title: '固定资产',
      icon: renderIcon(WalletOutlined),
      sort: 8,
    },
    children: [
      {
        path: 'purchase_orders',
        name: `${routeName}_purchase_orders`,
        meta: {
          title: '采购订单 (PO)',
        },
        component: () => import('@/views/assets/purchase_orders.vue'),
      },
      {
        path: 'entities',
        name: `${routeName}_entities`,
        component: ParentLayout,
        meta: {
          title: '资产实体',
        },
      },
    ],
  },
];

export default routes;
