import {  Image, Text, View } from 'react-native'
import React from 'react'
import { icons } from '@/constants/icons'

const saved = () => {
  return (
     <View className='bg-primary flex-1 px-10'>
          <View className='flex justify-center items-center flex-1 flex-col gap-5'>
            <Image source={icons.save} className='size-10' tintColor={"#Fff"}/>
            <Text className='text-gray-500  text-base'>Save</Text>
            <Text className='text-light-200 font-bold text-md'>Coming Soon...</Text>
          </View>
        </View>
  )
}

export default saved
