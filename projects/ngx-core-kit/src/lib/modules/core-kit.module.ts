import { NgModule } from '@angular/core';
import { NumberOnlyDirective } from '../directives/number-only.directive';

@NgModule({
    imports: [NumberOnlyDirective],
    exports: [NumberOnlyDirective]
})
export class CoreKitModule { }