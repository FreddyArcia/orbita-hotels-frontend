import { useContext } from "react";
import { AdultsInfoFields, ChildrenInfoFields } from ".";
import { HotelSelectedType } from "../../../../../store/hotelSelectedAtom";
import { GridAtom, TitleAtom } from "../../../../atoms";
import { Distribution } from "../../../operatorRecommends/operatorCardResult/type";
import { CheckoutMainContext } from "../../../../organisms/checkOut";
import { FormContextType } from "../../../../organisms/checkOut/type";

export const GuestsInfoFields = (data: HotelSelectedType) => {
  const propsContext = useContext<FormContextType | undefined>(
    CheckoutMainContext
  );
  
  return data?.hotel?.distributions.map(
    (item: Distribution, roomIndex: number) => {
      return (
        <GridAtom key={item.id} gap={3}>
          <GridAtom>
            <TitleAtom type="h2" style={{ color: "#397189" }}>
              {item.rooms[0].room_type}
            </TitleAtom>
          </GridAtom>
          {Array.from({ length: item.number_of_adults }, (_, index) => (
            <GridAtom gap={2} key={index + 1}>
              <GridAtom>
                <TitleAtom type="h3">Adulto {index + 1}</TitleAtom>
              </GridAtom>
              <AdultsInfoFields
                formData={propsContext?.formData!}
                upDateFormData={propsContext?.upDateFormData!}
                guestIndex={index}
                roomIndex={roomIndex}
              />
            </GridAtom>
          ))}
          {Array.from({ length: item.number_of_children }, (_, index) => (
            <GridAtom gap={2} key={index}>
              <GridAtom>
                <TitleAtom type="h3">Crianças {index + 1}</TitleAtom>
              </GridAtom>
              <ChildrenInfoFields
                formData={propsContext?.formData}
                upDateFormData={propsContext?.upDateFormData!}
              />
            </GridAtom>
          ))}
        </GridAtom>
      );
    }
  );
};
