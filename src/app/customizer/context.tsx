import { boardCustomizer, skateboardTextureData } from "@/constants/intext";
import React, { createContext, ReactNode, useContext, useMemo, useState } from "react";

type CustomizerControlsContext = {};

const defaultContext: CustomizerControlsContext = {
  selectWheel: skateboardTextureData.BoardCustomizerDocumentDataWheelsItem;
  setWheel: (wheel: skateboardTextureData.BoardCustomizerDocumentDataWheelsItem) => void;
  selectDeck: skateboardTextureData.BoardCustomizerDocumentDataDecksItem;
  setDeck: (deck: skateboardTextureData.BoardCustomizerDocumentDataDecksItem) => void;
  selectTruck: skateboardTextureData.BoardCustomizerDocumentDataTrucksItem;
  setTruck: (truck: skateboardTextureData.BoardCustomizerDocumentDataTrucksItem) => void;
  selectBolt: skateboardTextureData.BoardCustomizerDocumentDataBoltsItem;
  setBolt: (bolt: skateboardTextureData.BoardCustomizerDocumentDataBoltsItem) => void;

  
};

 const defaultContext: CustomizerControlsContext = {
  setWeel : () => {},
  setDeck : () => {},
  setTruck : () => {},
  setBolt : () => {},
  // selectWheel: null,
  // selectDeck: null,
  // selectTruck: null,
  // selectBolt: null,
 }

const CustomizerControlsContext = createContext(defaultContext);

type CustomizerControlsProviderProps = {
    defaultWheel? : skateboardTextureData.BoardCustomizerDocumentDataWheelsItem
    defaultDeck? : skateboardTextureData.BoardCustomizerDocumentDataDecksItem
    defaultTruck? : skateboardTextureData.BoardCustomizerDocumentDataTrucksItem
    defaultBolt? : skateboardTextureData.BoardCustomizerDocumentDataBoltsItem
  children?: ReactNode;
};

export function CustomizerControlsProviderProps({
    defaultWheel,
    defaultDeck,
    defaultTruck,
    defaultBolt,
  children,
}: CustomizerControlsProviderProps) {
    const [selectWheel, setWheel] = useState(defaultWheel)
    const [selectDeck, setDeck] = useState(defaultDeck)
    const [selectTruck, setTruck] = useState(defaultTruck)
    const [selectBolt, setBolt] = useState(defaultBolt)



  const value = useMemo<CustomizerControlsContext>(() => {
    return {selectWheel, setWheel, selectDeck, setDeck, selectTruck, setTruck, selectBolt, setBolt};
  }, [selectWheel, selectDeck, selectTruck, selectBolt]);

  return (
    <CustomizerControlsContext.Provider value={value}>
      {children}
    </CustomizerControlsContext.Provider>
  );
}

export function useCustomizerControls() {
  return useContext(CustomizerControlsContext);
}
