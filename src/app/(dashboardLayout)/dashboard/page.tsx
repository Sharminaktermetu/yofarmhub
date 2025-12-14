'use client'
import ItemCard, { ItemCardProps } from '@/components/common/Cards/ItemCard'
import SummaryCard from '@/components/common/Cards/SummaryCard'
import { authRoutes, dashboardRoutes, marketReportRoutes, postRoutes, userRoutes } from '@/constants/end-point'
import { useFetchResourceQuery } from '@/redux/api/curd'
import { tagTypes } from '@/redux/tag-types'
import { Grid2x2Plus } from 'lucide-react'
import React, { useState } from 'react'

const Dashboardpage = () => {
    const [items, setItems] = useState<any[]>([]);

   const { data: reports } = useFetchResourceQuery({url: marketReportRoutes.get, tags: tagTypes.marketReport});
 
    const { data: fetchedItems } = useFetchResourceQuery({url: dashboardRoutes.get, tags: tagTypes.auth});

  

    React.useEffect(() => {
      if (fetchedItems && fetchedItems.data) {
        setItems(fetchedItems.data);
      }
    }, [fetchedItems]);
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <SummaryCard icon={<Grid2x2Plus />} title="Total users" value={fetchedItems?.data?.totalUsersCount} subtitle="" />
      <SummaryCard icon={<Grid2x2Plus />} title="Total Orders" value={fetchedItems?.data?.planPurchaseUsersCount} subtitle="" />
      <SummaryCard icon={<Grid2x2Plus />} title="Total Posts" value={fetchedItems?.data?.totalPostsCount} subtitle="" />
      <SummaryCard icon={<Grid2x2Plus />} title="Total Revenue" value="$50,000" subtitle="" />
    </div>

      <div className="space-y-4 mt-6">
        <div className='flex justify-between items-center'>
         
            <h2 className="text-xl font-semibold mb-2">Last Saved Item’s List.</h2>
           
          
        </div>
        {/* add the default data */}
         <div className="space-y-4 mt-6">
       {reports?.data?.map((item:ItemCardProps, index:number) => (
         <ItemCard
              key={index}
              productName={item.productName}
              currentPrice={item.currentPrice}
              recentPrice={item.recentPrice}
              changePercentage={item.changePercentage}
              growthPositive={parseFloat(item.changePercentage) > 0}

            />
     
        ))}
     </div>
    </div>
    </>
  );
};


export default Dashboardpage
