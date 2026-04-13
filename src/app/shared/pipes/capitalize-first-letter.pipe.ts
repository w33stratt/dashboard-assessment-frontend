import { Pipe, PipeTransform } from '@angular/core';
import { ActionTypeEnum } from '../../core/enums/action-type.enum';

@Pipe({
  name: 'capitalizeFirstLetter',
  standalone: true
})
export class CapitalizeFirstLetterPipe implements PipeTransform {

  transform(string: keyof typeof ActionTypeEnum | undefined): string {
    if (string) return string.charAt(0) + string.slice(1).toLocaleLowerCase();

    return '';
  }

}
