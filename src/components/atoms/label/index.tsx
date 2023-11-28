import { ReactElement } from "react";

export type LabelAtomProps = {
  children: React.ReactNode;
  htmlFor?: string;
  important?: boolean;
  style?: any;
};

const LabelAtom = ({
  htmlFor,
  children,
  important=false,
  style,
}: LabelAtomProps): ReactElement => {
  return (
    <label htmlFor={htmlFor ?? ""} style={style}>
      {children}{important == true ? <span>*</span> : ''}
    </label>
  );
};

export default LabelAtom;